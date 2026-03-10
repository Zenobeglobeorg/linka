import { ServiceCategory } from '@/types/Service';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export const NEXT_PUBLIC_SENTRY_DSN = process.env.NEXT_PUBLIC_SENTRY_DSN;

export const SERVICE_CATEGORY_LABELS: {
  [key in ServiceCategory]: string
} = {
  [ServiceCategory.SCHOOL_SUPPORT]: 'Soutien scolaire',
  [ServiceCategory.RENOVATION]: 'Rénovation',
  [ServiceCategory.DELIVERY]: 'Livraison',
  [ServiceCategory.RELOCATION]: 'Déménagement',
  [ServiceCategory.CLEANING]: 'Nettoyage',
  [ServiceCategory.HEALTH]: 'Santé',
  [ServiceCategory.SALON_SPA]: 'Salon & Spa',
  [ServiceCategory.TECHNICIANS]: 'Techniciens',
  [ServiceCategory.RESTAURANTION]: 'Restauration',
  [ServiceCategory.IT]: "Technologies de l'information",
}
