import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function AddOffer() {
  const { clients, addOffer } = useContext(AppContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    clientId: '',
    description: '',
    price: '',
    deliveryDay: '',
    status: 'Beklemede'
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validasyon
    if (!formData.title.trim()) return setError('Teklif başlığı girmelisiniz.');
    if (!formData.clientId) return setError('Lütfen bir müşteri seçin.');
    if (!formData.price || formData.price <= 0) return setError('Geçerli bir tutar girmelisiniz.');
    if (!formData.deliveryDay || formData.deliveryDay <= 0) return setError('Teslimat süresi girmelisiniz.');

    // Veriyi Context'e gönderirken ID ve sayısal değerleri dönüştürüyoruz
    const newOffer = {
      ...formData,
      clientId: Number(formData.clientId),
      price: Number(formData.price),
      deliveryDay: Number(formData.deliveryDay)
    };

    addOffer(newOffer);
    navigate('/offers');
  };

  // Eğer sistemde hiç müşteri yoksa teklif oluşturmayı engelle
  if (clients.length === 0) {
    return (
      <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-sm text-center border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Önce Müşteri Eklemelisiniz</h2>
        <p className="text-gray-600 mb-6">Teklif oluşturabilmek için sistemde en az bir müşteri kayıtlı olmalıdır.</p>
        <button 
          onClick={() => navigate('/add-client')}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium"
        >
          Müşteri Ekleme Sayfasına Git
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Yeni Teklif Oluştur</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 space-y-5">
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm font-medium">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teklif Başlığı *</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Örn: E-Ticaret Web Sitesi"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Müşteri Seçimi *</label>
          <select 
            name="clientId" 
            value={formData.clientId} 
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="">-- Müşteri Seçin --</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>
                {client.name} {client.company && `(${client.company})`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Açıklama</label>
          <textarea 
            name="description" 
            value={formData.description} 
            onChange={handleChange}
            rows="3"
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Teklifin kapsamı ve detayları..."
          ></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tutar (TL) *</label>
            <input 
              type="number" 
              name="price" 
              value={formData.price} 
              onChange={handleChange}
              min="0"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Örn: 15000"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Teslim Süresi (Gün) *</label>
            <input 
              type="number" 
              name="deliveryDay" 
              value={formData.deliveryDay} 
              onChange={handleChange}
              min="1"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Örn: 14"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end gap-3">
          <button 
            type="button" 
            onClick={() => navigate('/offers')}
            className="px-5 py-2.5 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
          >
            İptal
          </button>
          <button 
            type="submit" 
            className="px-5 py-2.5 bg-blue-600 text-white hover:bg-blue-700 rounded-lg font-medium transition-colors"
          >
            Teklifi Oluştur
          </button>
        </div>
      </form>
    </div>
  );
}