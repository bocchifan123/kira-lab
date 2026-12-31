import { z } from "zod";

export const CONTACT_CATEGORIES = [
  "Micro-soudure",
  "Rebillage & BGA",
  "Récupération de données",
  "Modding Console",
  "Autre",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer votre nom ou pseudo (min. 2 caractères).")
    .max(80, "Le nom ne doit pas dépasser 80 caractères."),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse e-mail valide.")
    .max(120, "L'adresse e-mail est trop longue."),
  category: z.enum(CONTACT_CATEGORIES, {
    error: "Veuillez sélectionner une catégorie.",
  }),
  device: z
    .string()
    .trim()
    .max(100, "Le nom de l'appareil est trop long.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Décrivez brièvement votre besoin ou panne (min. 10 caractères).")
    .max(2000, "Votre message est trop long (max. 2000 caractères)."),
  rgpdAccepted: z.boolean().refine((val) => val === true, {
    message:
      "Vous devez accepter la Politique de Confidentialité pour envoyer votre demande.",
  }),
  // Honeypot anti-spam (doit rester vide)
  website: z.string().max(200).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
