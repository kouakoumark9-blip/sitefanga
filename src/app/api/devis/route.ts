import { NextResponse } from "next/server";
import { Resend } from "resend";
import { company } from "@/data/company";
import { devisSchema } from "@/lib/devis-schema";
import { rateLimit } from "@/lib/rate-limit";

/** Échappe le HTML pour éviter toute injection dans l'e-mail. */
const esc = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  // 1. Limitation de débit : 5 demandes / 10 minutes / IP.
  const limited = rateLimit(`devis:${clientIp(request)}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, message: "Trop de demandes. Réessayez dans quelques minutes ou contactez-nous sur WhatsApp." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } },
    );
  }

  // 2. Lecture et validation du corps (limite de taille simple).
  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 10_000) throw new Error("payload too large");
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, message: "Requête invalide." }, { status: 400 });
  }

  // 3. Honeypot : si le champ caché est rempli, on répond « succès » sans rien envoyer.
  if (typeof body === "object" && body !== null && "website" in body && (body as { website?: unknown }).website) {
    return NextResponse.json({ ok: true });
  }

  const parsed = devisSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Certains champs sont invalides.", errors: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const data = parsed.data;

  // 4. Envoi via Resend.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[devis] RESEND_API_KEY manquante.");
    return NextResponse.json(
      { ok: false, message: "Le service d'envoi n'est pas disponible. Contactez-nous directement par WhatsApp ou par téléphone." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM || `${company.name} <onboarding@resend.dev>`;
  const to = process.env.DEVIS_TO_EMAIL || company.email;

  const rows: Array<[string, string]> = [
    ["Nom complet", data.fullName],
    ["Téléphone", data.phone],
    ["Type de projet", data.projectType],
    ["Localisation du chantier", data.location],
    ["Budget estimatif", data.budget || "Non précisé"],
    ["Description", data.description],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#0f172a">
      <h2 style="background:#3363AD;color:#fff;padding:16px;margin:0">Nouvelle demande de devis</h2>
      <table style="width:100%;border-collapse:collapse">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:10px;border-bottom:1px solid #e2e8f0;font-weight:bold;vertical-align:top;width:35%">${esc(k)}</td><td style="padding:10px;border-bottom:1px solid #e2e8f0;white-space:pre-wrap">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="color:#64748b;font-size:12px">Demande envoyée depuis le site ${esc(company.name)}.</p>
    </div>`;
  const text = rows.map(([k, v]) => `${k} : ${v}`).join("\n");

  try {
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `Demande de devis — ${data.projectType} — ${data.fullName}`,
      html,
      text,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("[devis] Échec d'envoi Resend :", err);
    return NextResponse.json(
      { ok: false, message: "L'envoi a échoué. Réessayez ou contactez-nous par WhatsApp." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Merci ! Votre demande a bien été envoyée. Nous vous recontactons très vite au numéro indiqué.",
  });
}
