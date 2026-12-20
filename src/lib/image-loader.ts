/** Loader d'images pour l'export statique : les fichiers sont servis tels quels, sous le basePath. */
export default function imageLoader({ src }: { src: string }): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}`;
}
