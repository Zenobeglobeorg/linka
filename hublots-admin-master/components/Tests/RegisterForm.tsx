'use client';

import React, { useState } from 'react';
import { toast, Toaster } from 'react-hot-toast';

interface RegisterFormData {
  fullname: string;
  email: string;
  phoneNumber: string;
  locale: string;
  address: string;
  password: string;
}

const RegisterForm: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    fullname: '',
    email: '',
    phoneNumber: '',
    locale: 'fr',
    address: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message);
        // Réinitialiser le formulaire après une soumission réussie
        setFormData({
          fullname: '',
          email: '',
          phoneNumber: '',
          locale: 'fr',
          address: '',
          password: '',
        });
      } else {
        toast.error(typeof data.message === 'string' ? data.message : 'Une erreur est survenue');
      }
    } catch (error) {
      toast.error('Erreur lors de l\'inscription. Veuillez réessayer.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      <Toaster position="top-center" reverseOrder={false} />
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          placeholder="Nom complet"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="tel"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          placeholder="Numéro de téléphone"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Adresse"
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Mot de passe"
          className="w-full p-2 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          S&#39inscrire
        </button>
      </form>
    </div>
  );
};

export default RegisterForm;