export default function StateCard({ title, value}) {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium mb-2">{title}</h3>
            <p className="text-2xl font-bold text-gray-800">${value}</p>
        </div>
    );

}