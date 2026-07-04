import { Link } from 'react-router-dom';

export default function ClientCard({ client, offerCount, onDelete }) {
  // Silme işlemi için küçük bir onay penceresi çıkaralım
  const handleDelete = () => {
    if (window.confirm(`${client.name} isimli müşteriyi silmek istediğinize emin misiniz?`)) {
      onDelete(client.id);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex-grow">
        <h3 className="text-lg font-bold text-gray-800">{client.name}</h3>
        <p className="text-sm text-gray-500 font-medium mb-4">{client.company}</p>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <p><span className="font-semibold text-gray-700">E-posta:</span> {client.email}</p>
          <p><span className="font-semibold text-gray-700">Telefon:</span> {client.phone}</p>
          <p>
            <span className="font-semibold text-gray-700 mr-2">Sektör:</span> 
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-xs font-medium">
              {client.sector}
            </span>
          </p>
          <p><span className="font-semibold text-gray-700">Teklif Sayısı:</span> {offerCount}</p>
        </div>
      </div>
      
      {/* Aksiyon Butonları */}
      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
        <Link 
          to={`/clients/${client.id}`}
          className="flex-1 text-center bg-blue-50 text-blue-600 py-2 rounded-md hover:bg-blue-100 transition-colors font-medium text-sm"
        >
          Detay
        </Link>
        <button 
          onClick={handleDelete}
          className="flex-1 bg-red-50 text-red-600 py-2 rounded-md hover:bg-red-100 transition-colors font-medium text-sm"
        >
          Sil
        </button>
      </div>
    </div>
  );
}
