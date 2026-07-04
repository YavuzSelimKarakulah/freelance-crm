import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4 shadow">
            <div className="container mx-auto flex flex-wrap gap-4 items-center">
                <Link to="/" className="font-bold text-xl mr-4">Freelance CRM</Link>
                <Link to="/" className="hover:text-blue-200">Dashboard</Link>
                <Link to="/clients" className="hover:text-blue-200">Müşteriler</Link>
                <Link to="/add-client" className="hover:text-blue-200">Müşteri Ekle</Link>
                <Link to="/offers" className="hover:text-blue-200">Teklifler</Link>
                <Link to="/add-offer" className="hover:text-blue-200">Teklif Oluştur</Link>
            </div>
        </nav>
    );
}