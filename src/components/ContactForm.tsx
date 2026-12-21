"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Send, TriangleAlert } from "lucide-react";
import { devisSchema, type DevisInput } from "@/lib/devis-schema";
import { projectTypes, projectTypeLabels, type ProjectType } from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { whatsappLink } from "@/lib/whatsapp";
import { withBase } from "@/lib/site";

/** Build GitHub Pages : pas d'API, la demande est préparée dans WhatsApp. */
const STATIC_MODE = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";
import { PREFILL_EVENT } from "./QuoteLink";

type Status = "idle" | "sending" | "success" | "error";

const field =
  "mt-1.5 block w-full rounded-lg border border-slate-400 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 focus-visible:border-brand aria-[invalid=true]:border-red-700";
const label = "block text-sm font-bold text-ink";
const errorText = "mt-1.5 flex items-start gap-1.5 text-sm font-medium text-red-700";

const defaults: Partial<DevisInput> = {
  fullName: "",
  phone: "+225 ",
  location: "",
  budget: "",
  description: "",
  consent: false,
  website: "",
};

/** Message WhatsApp reprenant les champs saisis. */
function buildWhatsAppMessage(v: Partial<DevisInput>): string {
  const lines = [
    "Bonjour FANGA GROUP, je souhaite un devis.",
    v.fullName && `Nom : ${v.fullName}`,
    v.phone && v.phone.trim() !== "+225" && `Téléphone : ${v.phone}`,
    v.projectType && `Projet : ${v.projectType}`,
    v.location && `Localisation du chantier : ${v.location}`,
    v.budget && `Budget estimatif : ${v.budget}`,
    v.description && `Description : ${v.description}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [sentWaLink, setSentWaLink] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    reset,
    control,
    formState: { errors },
  } = useForm<DevisInput>({
    resolver: zodResolver(devisSchema),
    defaultValues: defaults as DevisInput,
    mode: "onTouched",
  });

  // Préremplissage depuis les cartes « Services ».
  useEffect(() => {
    const onPrefill = (event: Event) => {
      const type = (event as CustomEvent<ProjectType>).detail;
      if (projectTypes.includes(type)) setValue("projectType", type, { shouldValidate: true });
    };
    const fromUrl = new URLSearchParams(window.location.search).get("projet") as ProjectType | null;
    if (fromUrl && projectTypes.includes(fromUrl)) setValue("projectType", fromUrl);
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [setValue]);

  // Lien WhatsApp mis à jour en direct avec les champs saisis.
  const watched = useWatch({ control });
  const waHref = whatsappLink(buildWhatsAppMessage(watched as Partial<DevisInput>));

  const onSubmit = async (data: DevisInput) => {
    setStatus("sending");
    setServerMessage("");
    if (STATIC_MODE) {
      trackEvent("generate_lead", { method: "whatsapp-statique", project_type: data.projectType });
      setSentWaLink(whatsappLink(buildWhatsAppMessage(data)));
      setServerMessage("Votre demande est prête. Appuyez sur le bouton ci-dessous : WhatsApp s'ouvre avec le message déjà rédigé, il ne reste qu'à l'envoyer.");
      setStatus("success");
      reset(defaults as DevisInput);
      return;
    }
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (!res.ok || !json.ok) throw new Error(json.message || "Envoi impossible.");
      trackEvent("generate_lead", { method: "formulaire", project_type: data.projectType });
      setServerMessage(json.message || "Votre demande a bien été envoyée.");
      setStatus("success");
      reset(defaults as DevisInput);
    } catch (err) {
      setServerMessage(
        err instanceof Error ? err.message : "Une erreur est survenue. Contactez-nous par WhatsApp ou par téléphone.",
      );
      setStatus("error");
    }
  };

  // Le lien WhatsApp ne s'ouvre que si les champs essentiels sont valides.
  const onWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const essentials = devisSchema.omit({ consent: true, website: true }).safeParse(getValues());
    if (!essentials.success) {
      event.preventDefault();
      void trigger(["fullName", "phone", "projectType", "location", "description"]);
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="card-top rounded-lg bg-white p-8 text-center shadow-md">
        <CheckCircle2 className="mx-auto size-14 text-whatsapp" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-bold text-ink">Demande envoyée</h3>
        <p className="mt-2 text-slate-700">{serverMessage}</p>
        {sentWaLink && (
          <a href={sentWaLink} target="_blank" rel="noopener noreferrer" data-track-place="formulaire" className="mt-5 inline-flex items-center justify-center gap-2 bg-whatsapp px-6 py-3.5 font-bold text-white hover:bg-whatsapp-dark">
            <MessageCircle className="size-5" aria-hidden="true" />
            Ouvrir WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={() => { setStatus("idle"); setSentWaLink(""); }}
          className="mt-6 rounded-lg bg-brand px-6 py-3 font-bold text-white hover:bg-brand-dark"
        >
          Faire une nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Formulaire de demande de devis"
      className="card-top rounded-lg bg-white p-6 shadow-md sm:p-8"
    >
      <h3 className="text-2xl font-bold text-ink">Demandez votre devis gratuit</h3>
      <p className="mt-1 text-sm text-slate-700">Les champs marqués d&apos;un * sont obligatoires.</p>

      <div className="mt-6 space-y-5">
        {/* Honeypot anti-spam : invisible pour les humains et les lecteurs d'écran */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Ne pas remplir ce champ
            <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
          </label>
        </div>

        <div>
          <label htmlFor="fullName" className={label}>Nom complet *</label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            className={field}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName && <p id="fullName-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className={label}>Téléphone *</label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={field}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
            {...register("phone")}
          />
          <p id="phone-hint" className="mt-1.5 text-sm text-slate-600">Indicatif +225 par défaut. Vous êtes à l&apos;étranger ? Remplacez-le.</p>
          {errors.phone && <p id="phone-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="projectType" className={label}>Type de projet *</label>
          <select
            id="projectType"
            className={field}
            defaultValue=""
            aria-invalid={!!errors.projectType}
            aria-describedby={errors.projectType ? "projectType-error" : undefined}
            {...register("projectType")}
          >
            <option value="" disabled>Choisissez une prestation…</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{projectTypeLabels[type]}</option>
            ))}
          </select>
          {errors.projectType && <p id="projectType-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.projectType.message}</p>}
        </div>

        <div>
          <label htmlFor="location" className={label}>Localisation du chantier *</label>
          <input
            id="location"
            type="text"
            autoComplete="off"
            placeholder="Quartier, commune, ville"
            className={field}
            aria-invalid={!!errors.location}
            aria-describedby={errors.location ? "location-error" : undefined}
            {...register("location")}
          />
          {errors.location && <p id="location-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.location.message}</p>}
        </div>

        <div>
          <label htmlFor="budget" className={label}>Budget estimatif <span className="font-normal text-slate-600">(optionnel)</span></label>
          <input
            id="budget"
            type="text"
            inputMode="text"
            placeholder="Ex. : 25 000 000 FCFA"
            className={field}
            aria-invalid={!!errors.budget}
            aria-describedby={errors.budget ? "budget-error" : undefined}
            {...register("budget")}
          />
          {errors.budget && <p id="budget-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.budget.message}</p>}
        </div>

        <div>
          <label htmlFor="description" className={label}>Description du projet *</label>
          <textarea
            id="description"
            rows={5}
            className={field}
            placeholder="Surface, nombre de niveaux, travaux souhaités, délais…"
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "description-error" : undefined}
            {...register("description")}
          />
          {errors.description && <p id="description-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.description.message}</p>}
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              id="consent"
              type="checkbox"
              className="mt-1 size-5 shrink-0 rounded border-slate-500 accent-brand"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              {...register("consent")}
            />
            <label htmlFor="consent" className="text-sm text-slate-800">
              J&apos;accepte que FANGA GROUP utilise ces informations pour répondre à ma demande de devis, conformément à la{" "}
              <a href={withBase("/politique-de-confidentialite/")} className="font-bold text-brand underline">politique de confidentialité</a>. *
            </label>
          </div>
          {errors.consent && <p id="consent-error" className={errorText}><TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{errors.consent.message}</p>}
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-lg bg-red-50 p-4 text-sm font-medium text-red-800">
          <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          {serverMessage}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-4 text-base font-bold text-ink hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "sending" ? (
            <><Loader2 className="size-5 animate-spin" aria-hidden="true" />Envoi en cours…</>
          ) : (
            <><Send className="size-5" aria-hidden="true" />Envoyer ma demande</>
          )}
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onWhatsAppClick}
          data-track-place="formulaire"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-6 py-4 text-base font-bold text-white hover:bg-whatsapp-dark"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          Envoyer via WhatsApp
        </a>
      </div>
    </form>
  );
}
