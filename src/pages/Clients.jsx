import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import ClientCard from '../components/ClientCard';
import SearchInput from '../components/SearchInput';

export default function Clients() {
  const { clients, offers, deleteClient } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');

  // Arama kelimesine göre müşterileri filtreleme (küçük harfe çevirerek)
  const filteredClients = clients.filter(client => {
    const term = searchTerm.toLowerCase();
    return (
      client.name.toLowerCase().includes(term) ||
      client.company.toLowerCase().includes(term) ||
      client.sector.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6">
      {/* Üst Kısım: Başlık ve Ekleme Butonu */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Müşteriler</h1>
        <Link 
          to="/add-client" 
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 text-sm"
        >
          <span>+ Yeni Müşteri</span>
        </Link>
      </div>

      {/* Arama Alanı */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <SearchInput 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          placeholder="Müşteri adı, firma veya sektöre göre ara..." 
        />
      </div>

      {/* Müşteri Listesi veya Boş Durum */}
      {filteredClients.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-lg shadow-sm border border-gray-100 text-gray-500">
          {searchTerm 
            ? 'Arama kriterlerine uygun müşteri bulunamadı.' 
            : 'Henüz müşteri eklenmemiş. Sağ üstten yeni müşteri ekleyebilirsiniz.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredClients.map(client => {
            // Bu müşteriye ait tekliflerin sayısını buluyoruz
            const clientOffersCount = offers.filter(offer => offer.clientId === client.id).length;
            
            return (
              <ClientCard 
                key={client.id} 
                client={client} 
                offerCount={clientOffersCount}
                onDelete={deleteClient}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}