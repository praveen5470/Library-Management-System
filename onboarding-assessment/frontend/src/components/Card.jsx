export default function Card({ title, description }) {
  return (
    <div className="bg-white border border-border rounded-lg shadow-card p-6 h-full transition-transform duration-200 hover:-translate-y-0.5">
      <h3 className="text-lg font-semibold text-secondary mb-2">{title}</h3>
      <p className="text-sm text-muted leading-6">{description}</p>
    </div>
  );
}