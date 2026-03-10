import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface OfferDetailsProps {
  formData: any;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const OfferDetails: React.FC<OfferDetailsProps> = ({ formData, handleInputChange }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Profil d&#39;un compte prestataire</h2>
      <p className="text-sm text-gray-500">Toutes les informations entrées ci-dessous seront vérifié. Veuillez-vous rassurer de la véraciter de ceux.</p>

      <div>
        <Label>Ajouter une offre au service</Label>
        <div className="flex space-x-4">
          <Input
            id="offerName"
            name="offerName"
            placeholder="Nom"
            value={formData.offerName || ''}
            onChange={handleInputChange}
          />
          <Input
            id="price"
            name="price"
            type="number"
            placeholder="Prix"
            value={formData.price || ''}
            onChange={handleInputChange}
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <Label htmlFor="executionTime">Temps d&#39;exécution en jour</Label>
        <div className="flex items-center">
          <button className="px-2 py-1 border rounded-l">-</button>
          <Input
            id="executionTime"
            name="executionTime"
            type="number"
            className="w-16 text-center border-t border-b"
            value={formData.executionTime || 0}
            onChange={handleInputChange}
          />
          <button className="px-2 py-1 border rounded-r">+</button>
        </div>
      </div>

      <div>
        <Label>Ajouter du contenu à l&#39;offre</Label>
        <Textarea
          id="offerDescription"
          name="offerDescription"
          placeholder="Description"
          value={formData.offerDescription || ''}
          onChange={handleInputChange}
          rows={3}
        />
        <Textarea
          id="offerCharacteristics"
          name="offerCharacteristics"
          placeholder="Caractéristique"
          value={formData.offerCharacteristics || ''}
          onChange={handleInputChange}
          rows={3}
          className="mt-2"
        />
      </div>
    </div>
  );
};

export default OfferDetails;