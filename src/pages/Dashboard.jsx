import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const { clients, offers } = useContext(AppContext);

  // --- HESAPLAMALAR ---
  const totalClients = clients.length;

  const activeProjects = offers.filter(offer => offer.status === 'Kabul Edildi');
  const activeProjectsCount = activeProjects.length;

  const pendingOffers = offers.filter(offer => offer.status === 'Beklemede');
  const pendingOffersCount = pendingOffers.length;

  // Kabul edilen tekliflerin toplam tutarını hesaplama
  const totalRevenue = activeProjects.reduce((sum, offer) => sum + Number(offer.price), 0);

  // Son 5 teklifi al (En yenisi en üstte görünsün diye diziyi ters çeviriyoruz)
  const recentOffers = [...offers].reverse().slice(0, 5);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Genel Özet</h1>

      {/* Üst Kısım: İstatistik Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Toplam Müşteri" value={totalClients} />
        <StatCard title="Aktif Proje" value={activeProjectsCount} />
        <StatCard title="Bekleyen Teklif" value={pendingOffersCount} />
        <StatCard 
          title="Kabul Edilen Gelir" 
          value={`${totalRevenue.toLocaleString('tr-TR')} TL`} 
        />
      </div>

      {/* Alt Kısım: Son Teklifler Tablosu */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Son Teklifler</h2>
          <Link to="/offers" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            Tümünü Gör
          </Link>
        </div>

        {recentOffers.length === 0 ? (
          <div className="p-6 text-gray-500">Henüz teklif bulunmuyor.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="py-3 px-6 font-medium">Başlık</th>
                  <th className="py-3 px-6 font-medium">Müşteri</th>
                  <th className="py-3 px-6 font-medium">Tutar</th>
                  <th className="py-3 px-6 font-medium">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOffers.map(offer => {
                  // Teklifteki clientId üzerinden müşterinin adını buluyoruz
                  const client = clients.find(c => c.id === offer.clientId);
                  
                  return (
                    <tr key={offer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-6 font-medium text-gray-800">{offer.title}</td>
                      <td className="py-3 px-6 text-gray-600">
                        {client ? client.name : 'Bilinmeyen Müşteri'}
                      </td>
                      <td className="py-3 px-6 text-gray-800">
                        {Number(offer.price).toLocaleString('tr-TR')} TL
                      </td>
                      <td className="py-3 px-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium
                          ${offer.status === 'Kabul Edildi' ? 'bg-green-100 text-green-700' : ''}
                          ${offer.status === 'Beklemede' ? 'bg-yellow-100 text-yellow-700' : ''}
                          ${offer.status === 'Reddedildi' ? 'bg-red-100 text-red-700' : ''}
                          ${offer.status === 'Revize İstendi' ? 'bg-blue-100 text-blue-700' : ''}
                        `}>
                          {offer.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}