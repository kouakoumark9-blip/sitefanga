import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de FANGA GROUP, entreprise de bâtiment et travaux publics à Abidjan.",
  alternates: { canonical: "/mentions-legales" },
};

export default function MentionsLegalesPage() {
  return (
    <LegalLayout title="Mentions légales">
      <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
        {/* TODO: valeur réelle — compléter puis supprimer cet encadré */}
        Page à compléter par FANGA GROUP : les informations marquées « à renseigner » doivent être remplacées par les données officielles de l&apos;entreprise avant la mise en ligne.
      </p>

      <h2>Éditeur du site</h2>
      <ul>
        <li>Raison sociale : {company.legalName}</li>
        <li>Forme juridique : à renseigner</li>
        <li>Capital social : à renseigner</li>
        <li>N° RCCM : à renseigner</li>
        <li>N° de compte contribuable (CC) : à renseigner</li>
        <li>Siège : {company.address.street}, {company.address.locality}, {company.address.country}</li>
        <li>Téléphone : {company.phones.map((p) => p.display).join(" / ")}</li>
        <li>E-mail : <a href={`mailto:${company.email}`}>{company.email}</a></li>
        <li>Directeur de la publication : à renseigner</li>
      </ul>

      <h2>Hébergement</h2>
      <p>Hébergeur : à renseigner (ex. Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, si le site est déployé sur Vercel).</p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L&apos;ensemble des contenus de ce site (textes, images, logo, mise en page) est la propriété de {company.name} ou
        de ses partenaires. Toute reproduction sans autorisation écrite préalable est interdite.
      </p>

      <h2>Responsabilité</h2>
      <p>
        {company.name} s&apos;efforce de fournir des informations exactes et à jour, sans pouvoir garantir leur
        exhaustivité. Les devis ne sont valables que lorsqu&apos;ils ont été établis et signés par {company.name}.
      </p>

      <h2>Contact</h2>
      <p>Pour toute question relative au site : <a href={`mailto:${company.email}`}>{company.email}</a>.</p>
    </LegalLayout>
  );
}
