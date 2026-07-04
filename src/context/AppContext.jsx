import { createContext, useState, useEffect } from "react";
import { initialClients, initialOffers } from "../data/initialData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [clients, setClients] = useState(() => {
        const savedClients = localStorage.getItem('crm_clients');
        return savedClients ? JSON.parse(savedClients) : initialClients;
  });

  const [offers, setOffers] = useState(() => {
    const savedOffers = localStorage.getItem('crm_offers');
    return savedOffers ? JSON.parse(savedOffers) : initialOffers;
  });

    useEffect(() => {   
        localStorage.setItem('crm_clients', JSON.stringify(clients));
    }, [clients]);

    useEffect(() => {
        localStorage.setItem('crm_offers', JSON.stringify(offers));
    }, [offers]);

    // 3. Veri Yönetim Fonksiyonları
  const addClient = (newClient) => {
    // Benzersiz ID ataması için Date.now() kullanıyoruz
    const clientWithId = { ...newClient, id: Date.now() };
    setClients([...clients, clientWithId]);
  };

  const deleteClient = (id) => {
    setClients(clients.filter(client => client.id !== id));
    // Not: İleride "Müşteri silinince ona ait teklifler de silinsin" istersen
    // setOffers(offers.filter(offer => offer.clientId !== id)); ekleyebilirsin.
  };

  const addOffer = (newOffer) => {
    const offerWithId = {
      ...newOffer,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0] // Bugünün tarihi
    };
    setOffers([...offers, offerWithId]);
  };

  const updateOfferStatus = (id, newStatus) => {
    setOffers(offers.map(offer =>
      offer.id === id ? { ...offer, status: newStatus } : offer
    ));
  };

  const values = {
    clients,
    offers,
    addClient,
    deleteClient,
    addOffer,
    updateOfferStatus
  };

  return (
    <AppContext.Provider value={values}>
        {children}
    </AppContext.Provider>
  );
};

