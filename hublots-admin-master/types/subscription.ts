export interface Subscription {
    id: string;
    name: string;
    services: number | string;
    offers: number | string;
    commissions: string;
    prestations: number | string;
    promotions?: number | string;
    assistance?: string;
    price: string | number;
    buttonText: string;
    buttonColor: string;
    isPopular?: boolean;
  }