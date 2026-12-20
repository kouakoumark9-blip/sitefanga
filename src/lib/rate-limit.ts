/**
 * Limiteur de débit en mémoire (fenêtre glissante).
 *
 * ⚠️ En environnement serverless (Vercel), la mémoire n'est pas partagée entre
 * instances : cette protection freine les abus simples mais n'est pas absolue.
 * Pour un contrôle strict, complétez avec le pare-feu Vercel (règle de limitation
 * de débit sur /api/devis) ou un stockage partagé (Upstash Redis).
 */
const hits = new Map<string, number[]>();

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false, retryAfterSec: Math.ceil((windowMs - (now - recent[0])) / 1000) };
  }

  recent.push(now);
  hits.set(key, recent);

  // Nettoyage opportuniste pour éviter la croissance infinie de la Map.
  if (hits.size > 5000) {
    for (const [k, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    }
  }
  return { ok: true, retryAfterSec: 0 };
}
