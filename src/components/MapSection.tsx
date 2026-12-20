import { company } from "@/data/company";

/** Carte Google Maps pleine largeur (intégration sans clé d'API). */
const query = encodeURIComponent(`${company.address.street}, ${company.address.locality}`);
const fallbackQuery = encodeURIComponent("Cocody Angré, Abidjan, Côte d'Ivoire");

export function MapSection() {
  return (
    <section aria-label="Plan d'accès" className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-4">
        <iframe
          title={`Carte : ${company.name}, ${company.address.street}, ${company.address.locality}`}
          src={`https://maps.google.com/maps?q=${fallbackQuery}&z=14&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[26rem] w-full border-0"
        />
        <p className="mt-3 text-sm">
          <a href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline">
            Ouvrir dans Google Maps
          </a>
        </p>
      </div>
    </section>
  );
}
