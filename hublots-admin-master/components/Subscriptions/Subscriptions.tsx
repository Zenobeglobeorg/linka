// components/Subscription/Subscription.tsx

import React from 'react';
import { subscriptionData } from './subscriptionsData';
import { Button } from "@/components/ui/button";
import { Check, Plus } from 'lucide-react';

const Subscription: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Abonnements disponible</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {subscriptionData.map((sub, index) => (
          <div key={index} className={`bg-white rounded-lg shadow-md p-6 ${sub.isPopular ? 'border-2 border-yellow-500' : ''}`}>
            <h3 className="text-xl font-semibold mb-4">{sub.name}</h3>
            <ul className="space-y-2 mb-4">
              <li><Check className="inline-block mr-2" size={16} /> {sub.services} services</li>
              <li><Check className="inline-block mr-2" size={16} /> {sub.offers} offres</li>
              <li><Check className="inline-block mr-2" size={16} /> {sub.commissions}</li>
              <li><Check className="inline-block mr-2" size={16} /> {sub.prestations} prestations</li>
              {sub.promotions && <li><Check className="inline-block mr-2" size={16} /> {sub.promotions} promotions</li>}
              {sub.assistance && <li><Check className="inline-block mr-2" size={16} /> {sub.assistance}</li>}
            </ul>
            <Button className={`w-full ${sub.buttonColor} text-white`}>
              {sub.buttonText}
            </Button>
          </div>
        ))}
        <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-center border-2 border-dashed border-gray-300">
          <Button variant="outline" className="flex items-center">
            <Plus className="mr-2" size={16} /> Ajouter un abonnement
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Subscription;