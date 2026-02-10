export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 flex justify-between items-center hover:shadow-md transition">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
      </div>
      <div className="text-gray-400 text-2xl">{icon}</div>
    </div>
  );
}
