import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import OfferCard from '../components/OfferCard';

export default function Offers() {
  const { offers, clients, updateOfferStatus } = useContext(AppContext);

  // Teklifleri en yeni en üstte olacak şekilde tersine çevirelim
  const sortedOffers = [...offers].reverse();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Teklifler</h1>
        <Link 
          to="/add-offer" 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
        >
          + Yeni Teklif
        </Link>
      </div>

      {sortedOffers.length === 0 ? (
        <div className="bg-white p-10 text-center rounded-lg shadow-sm border border-gray-100">
          <p className="text-gray-500 mb-4">Sistemde henüz bir teklif kaydı bulunmuyor.</p>
          <Link to="/add-offer" className="text-blue-600 font-medium hover:underline">
            İlk teklifinizi oluşturmak için tıklayın.
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedOffers.map(offer => {
            // İlgili müşteriyi bul (Yoksa "Silinmiş Müşteri" olarak göster)
            const client = clients.find(c => c.id === offer.clientId);
            const clientName = client ? client.name : 'Silinmiş Müşteri';

            return (
              <OfferCard 
                key={offer.id} 
                offer={offer} 
                clientName={clientName}
                onStatusChange={updateOfferStatus}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}