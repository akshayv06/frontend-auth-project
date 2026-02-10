export default function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white/10 border border-white/20 rounded-xl p-5 mb-4">
      <div className="flex items-start gap-3">
        <div className="text-primary text-xl">{icon}</div>
        <div>
          <h4 className="font-semibold text-white">{title}</h4>
          <p className="text-sm text-gray-200">{desc}</p>
        </div>
      </div>
    </div>
  );
}
