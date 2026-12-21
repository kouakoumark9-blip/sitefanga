import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Bouton de retour (lien vers la page parente, fonctionne sans JavaScript). */
export function BackButton({
  href = "/",
  label = "Retour à l'accueil",
  tone = "light",
}: {
  href?: string;
  label?: string;
  tone?: "light" | "dark";
}) {
  const style =
    tone === "light"
      ? "border-white/60 text-white hover:bg-white hover:text-ink"
      : "border-ink/30 text-ink hover:bg-ink hover:text-white";
  return (
    <Link
      prefetch={false}
      href={href}
      className={`inline-flex items-center gap-2 border px-4 py-2 text-sm font-semibold uppercase transition-colors ${style}`}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
