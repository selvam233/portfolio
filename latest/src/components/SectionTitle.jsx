export default function SectionTitle({ title, className = "" }) {
  return (
    <h2 className={`text-3xl md:text-4xl font-bold text-center mb-12 ${className}`}>
      {title}
    </h2>
  );
}