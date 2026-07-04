import { useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clients, offers } = useContext(AppContext);

  // URL'den gelen id string olduğu için sayıya çevirerek arıyoruz
  const client = clients.find(c => c.id === parseInt(id));

  // Sadece bu müşteriye ait olan teklifleri filtrele
  const clientOffers = offers.filter(offer => offer.clientId === parseInt(id));

  // Eğer müşteri bulunamazsa hata ekranı göster
  if (!client) {
    return (
      <div className="text-center py-10">
        <h2 className="text-xl font-bold text-gray-700 mb-4">Müşteri bulunamadı!</h2>
        <button onClick={() => navigate('/clients')} className="text-blue-600 hover:underline">
          Müşteriler listesine dön
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Geri Dön Butonu ve Başlık */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/clients')} className="text-gray-500 hover:text-gray-800">
          &larr; Geri
        </button>
        <h1 className="text-2xl font-bold text-gray-800">Müşteri Detayı</h1>
      </div>

      {/* Müşteri Bilgileri Kartı */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{client.name}</h2>
            <p className="text-gray-500 mb-4">{client.company}</p>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold w-20 inline-block">Sektör:</span> {client.sector}</p>
              <p><span className="font-semibold w-20 inline-block">E-posta:</span> {client.email}</p>
              <p><span className="font-semibold w-20 inline-block">Telefon:</span> {client.phone}</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Notlar:</h3>
            <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-md min-h-[100px]">
              {client.note || 'Bu müşteri için henüz bir not eklenmemiş.'}
            </p>
          </div>
        </div>
      </div>

      {/* Müşterinin Teklifleri */}
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Bu Müşteriye Ait Teklifler</h2>
        
        {clientOffers.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 text-gray-500 text-center">
            Henüz teklif oluşturulmamış.
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <ul className="divide-y divide-gray-100">
              {clientOffers.map(offer => (
                <li key={offer.id} className="p-4 hover:bg-gray-50 flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-800">{offer.title}</h3>
                    <p className="text-sm text-gray-500">Tarih: {offer.createdAt}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-800">{Number(offer.price).toLocaleString('tr-TR')} TL</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {offer.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
