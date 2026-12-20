import { z } from "zod";
import { projectTypes } from "@/data/services";

/**
 * Schéma partagé client (React Hook Form) et serveur (route /api/devis).
 * Les messages sont en français : ils sont affichés tels quels sous les champs.
 */

/** Téléphone : l'indicatif +225 est proposé par défaut, mais un numéro étranger (diaspora) reste accepté. */
const phoneSchema = z
  .string()
  .trim()
  .min(1, "Indiquez votre numéro de téléphone.")
  .refine((value) => /^[+\d][\d\s().-]*$/.test(value), "Utilisez uniquement des chiffres, espaces et le signe +.")
  .refine((value) => {
    const count = value.replace(/\D/g, "").length;
    return count >= 8 && count <= 15;
  }, "Numéro invalide. Exemple : +225 07 01 311 010");

export const devisSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Indiquez votre nom complet.")
    .max(100, "Nom trop long (100 caractères maximum)."),
  phone: phoneSchema,
  projectType: z.enum(projectTypes, { error: "Choisissez un type de projet." }),
  location: z
    .string()
    .trim()
    .min(2, "Indiquez la localisation du chantier.")
    .max(150, "Localisation trop longue (150 caractères maximum)."),
  budget: z.string().trim().max(60, "Budget trop long (60 caractères maximum).").optional(),
  description: z
    .string()
    .trim()
    .min(10, "Décrivez votre projet en quelques mots (10 caractères minimum).")
    .max(2000, "Description trop longue (2 000 caractères maximum)."),
  consent: z.boolean().refine((value) => value === true, {
    message: "Vous devez accepter le traitement de vos données pour envoyer la demande.",
  }),
  /** Honeypot : doit rester vide. Un robot qui remplit tous les champs est ignoré. */
  website: z.string().max(0).optional(),
});

export type DevisInput = z.infer<typeof devisSchema>;
