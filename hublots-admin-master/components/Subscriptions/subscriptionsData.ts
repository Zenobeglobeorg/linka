// components/Subscription/subscriptionData.ts

import { Subscription } from '@/types/subscription';

export const subscriptionData: Subscription[] = [
  {
    name: 'Free',
    services: 3,
    offers: 3,
    commissions: '15% commissions',
    prestations: 3,
    price: 'Gratuit',
    buttonText: 'Gratuit',
    buttonColor: 'bg-blue-500',
    id: '1'
  },
  {
    name: 'Extra',
    services: 10,
    offers: 10,
    commissions: '10% commissions',
    prestations: 25,
    promotions: 2,
    assistance: 'Assistance 24h/24',
    price: '27 800 fcfa',
    buttonText: '27 800 fcfa',
    buttonColor: 'bg-green-500',
    id: '2'
  },
  {
    name: 'Premium',
    services: 'Services illimités',
    offers: 'Offres illimitées',
    commissions: '5% commissions',
    prestations: 'prestations illimitées',
    promotions: 'Promotions illimitées',
    assistance: 'Assistance 24h/24',
    price: '53 450 fcfa',
    buttonText: '53 450 fcfa',
    buttonColor: 'bg-yellow-500',
    isPopular: true,
    id: '3'
  },
];