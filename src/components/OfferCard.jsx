export default function OfferCard({ offer, clientName, onStatusChange }) {
  // Duruma göre arka plan ve metin rengi belirleyen yardımcı fonksiyon
  const getStatusColor = (status) => {
    switch (status) {
      case 'Kabul Edildi': return 'bg-green-100 text-green-700 border-green-200';
      case 'Reddedildi': return 'bg-red-100 text-red-700 border-red-200';
      case 'Revize İstendi': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Beklemede':
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    }
  };

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold text-gray-800 line-clamp-1" title={offer.title}>
          {offer.title}
        </h3>
        <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getStatusColor(offer.status)}`}>
          {offer.status}
        </span>
      </div>
      
      <p className="text-sm font-medium text-gray-500 mb-4">{clientName}</p>
      
      <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">
        {offer.description || "Açıklama girilmemiş."}
      </p>

      <div className="flex justify-between items-center text-sm mb-4 border-t border-gray-50 pt-4">
        <div>
          <p className="text-gray-500 text-xs">Tutar</p>
          <p className="font-bold text-gray-800">{Number(offer.price).toLocaleString('tr-TR')} TL</p>
        </div>
        <div className="text-right">
          <p className="text-gray-500 text-xs">Teslimat</p>
          <p className="font-semibold text-gray-700">{offer.deliveryDay} Gün</p>
        </div>
      </div>

      {/* Durum Güncelleme Alanı */}
      <div className="mt-auto pt-3 border-t border-gray-100">
        <label className="text-xs font-semibold text-gray-500 block mb-1">Durumu Güncelle</label>
        <select 
          value={offer.status}
          onChange={(e) => onStatusChange(offer.id, e.target.value)}
          className="w-full p-2 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-gray-50 cursor-pointer"
        >
          <option value="Beklemede">Beklemede</option>
          <option value="Kabul Edildi">Kabul Edildi</option>
          <option value="Revize İstendi">Revize İstendi</option>
          <option value="Reddedildi">Reddedildi</option>
        </select>
      </div>
    </div>
  );
}