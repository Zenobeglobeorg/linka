import React, { useState, ChangeEvent } from 'react';
import { X } from 'lucide-react';

interface MultiPageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  role: string[];
  nom: string;
  prenom: string;
  email: string;
  dateNaissance: string;
  genre: string;
  telephone: string;
  ville: string;
  quartier: string;
  service: {
    category: string;
    name: string;
    description: string;
  };
  offer: {
    name: string;
    executionTime: number;
    description: string;
    characteristics: string;
  };
}

const MultiPageModal: React.FC<MultiPageModalProps> = ({ isOpen, onClose }) => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [formData, setFormData] = useState<FormData>({
    role: [],
    nom: '',
    prenom: '',
    email: '',
    dateNaissance: '',
    genre: '',
    telephone: '',
    ville: '',
    quartier: '',
    service: {
      category: '',
      name: '',
      description: '',
    },
    offer: {
      name: '',
      executionTime: 0,
      description: '',
      characteristics: '',
    }
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prevData => ({
      ...prevData,
      role: checked 
        ? [...prevData.role, name]
        : prevData.role.filter(role => role !== name)
    }));
  };

  const handleServiceInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      service: {
        ...prevData.service,
        [name]: value
      }
    }));
  };

  const handleOfferInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      offer: {
        ...prevData.offer,
        [name]: name === 'executionTime' ? parseInt(value) || 0 : value
      }
    }));
  };

  const handleContinue = () => {
    setCurrentPage(prevPage => prevPage + 1);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 0:
        return (
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Création d&#39;un compte</h2>
            <div className="flex space-x-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white">K</div>
              <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-white">M</div>
            </div>
            <div className="mb-4">
              <p className="font-bold">Rôle(s)</p>
              <div className="flex space-x-2">
                <label className="flex items-center">
                  <input type="checkbox" name="Prestataire" className="mr-2" onChange={handleCheckboxChange} />
                  Prestataire
                </label>
                <label className="flex items-center">
                  <input type="checkbox" name="Partenaire" className="mr-2" onChange={handleCheckboxChange} />
                  Partenaire
                </label>
                <label className="flex items-center">
                  <input type="checkbox" name="Client" className="mr-2" onChange={handleCheckboxChange} />
                  Client
                </label>
              </div>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                name="nom"
                placeholder="Nom"
                className="w-full p-2 border rounded"
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="prenom"
                placeholder="Prénom"
                className="w-full p-2 border rounded"
                onChange={handleInputChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="w-full p-2 border rounded"
                onChange={handleInputChange}
              />
              <div className="flex space-x-4">
                <input
                  type="date"
                  name="dateNaissance"
                  placeholder="Né(e) le"
                  className="w-1/2 p-2 border rounded"
                  onChange={handleInputChange}
                />
                <select
                  name="genre"
                  className="w-1/2 p-2 border rounded"
                  onChange={handleInputChange}
                >
                  <option value="">Genre</option>
                  <option value="Masculin">Masculin</option>
                  <option value="Féminin">Féminin</option>
                </select>
              </div>
              <input
                type="tel"
                name="telephone"
                placeholder="Téléphone"
                className="w-full p-2 border rounded"
                onChange={handleInputChange}
              />
              <div className="flex space-x-4">
                <input
                  type="text"
                  name="ville"
                  placeholder="Ville"
                  className="w-1/2 p-2 border rounded"
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="quartier"
                  placeholder="Quartier"
                  className="w-1/2 p-2 border rounded"
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Profil d&#39;un compte prestataire</h2>
            <div className="space-y-4">
              <select
                name="category"
                className="w-full p-2 border rounded"
                onChange={handleServiceInputChange}
              >
                <option value="">Choisir une catégorie</option>
                {/* Add category options here */}
              </select>
              <input
                type="text"
                name="name"
                placeholder="Nom du service"
                className="w-full p-2 border rounded"
                onChange={handleServiceInputChange}
              />
              <textarea
                name="description"
                placeholder="Description"
                className="w-full p-2 border rounded"
                onChange={handleServiceInputChange}
              />
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <div key={num} className="w-16 h-16 border-2 border-dashed border-gray-300 rounded flex items-center justify-center">
                    <span className="text-2xl text-gray-300">+</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="p-6">
            <h2 className="text-xl font-bold mb-4">Profil d&#39;un compte prestataire</h2>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Nom"
                  className="w-3/4 p-2 border rounded"
                  onChange={handleOfferInputChange}
                />
                <div className="w-1/4 flex items-center space-x-2 border rounded p-2">
                  <button className="text-xl" onClick={() => handleOfferInputChange({ target: { name: 'executionTime', value: (formData.offer.executionTime - 1).toString() } } as ChangeEvent<HTMLInputElement>)}>-</button>
                  <span>{formData.offer.executionTime}</span>
                  <button className="text-xl" onClick={() => handleOfferInputChange({ target: { name: 'executionTime', value: (formData.offer.executionTime + 1).toString() } } as ChangeEvent<HTMLInputElement>)}>+</button>
                </div>
              </div>
              <textarea
                name="description"
                placeholder="Description"
                className="w-full p-2 border rounded"
                onChange={handleOfferInputChange}
              />
              <textarea
                name="characteristics"
                placeholder="Caractéristique"
                className="w-full p-2 border rounded"
                onChange={handleOfferInputChange}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="relative">
          <button onClick={onClose} className="absolute top-2 right-2">
            <X size={24} />
          </button>
          {renderPage()}
          <div className="p-4 flex justify-between">
            <div className="flex space-x-1">
              {[0, 1, 2].map((page) => (
                <div
                  key={page}
                  className={`w-2 h-2 rounded-full ${currentPage === page ? 'bg-blue-500' : 'bg-gray-300'}`}
                />
              ))}
            </div>
            <button
              onClick={handleContinue}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Continuer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiPageModal;