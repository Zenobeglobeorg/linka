// Fonction pour enregistrer un nouveau prestataire
const registerProvider = async (userData: any) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) throw new Error('Registration failed');
      return response.json();
    } catch (error) {
      console.error('Error registering provider:', error);
      throw error;
    }
  };
  
  // Fonction pour créer un nouveau service
  const createService = async (serviceData: any) => {
    try {
      const response = await fetch('/api/services/new', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(serviceData),
      });
      if (!response.ok) throw new Error('Service creation failed');
      return response.json();
    } catch (error) {
      console.error('Error creating service:', error);
      throw error;
    }
  };
  
  // Fonction pour créer une nouvelle offre
  const createOffer = async (offerData: any) => {
    try {
      const response = await fetch('/api/services/offers/new', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(offerData),
      });
      if (!response.ok) throw new Error('Offer creation failed');
      return response.json();
    } catch (error) {
      console.error('Error creating offer:', error);
      throw error;
    }
  };
  
  // Fonction pour gérer la soumission complète du formulaire
  const handleFormSubmit = async (formData: any) => {
    try {
      // Étape 1 : Enregistrer le prestataire
      const userResponse = await registerProvider(formData);
      
      // Étape 2 : Créer le service
      const serviceData = {
        ...formData,
        provider: userResponse.data.id // Utiliser l'ID du prestataire nouvellement créé
      };
      const serviceResponse = await createService(serviceData);
      
      // Étape 3 : Créer l'offre
      const offerData = {
        ...formData,
        service: serviceResponse.data.id // Utiliser l'ID du service nouvellement créé
      };
      await createOffer(offerData);
    } catch (error) {
      console.error('Error in registration process:', error);
    }
  };
  
  export { registerProvider, createService, createOffer, handleFormSubmit };