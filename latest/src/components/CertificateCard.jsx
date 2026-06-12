export default function CertificateCard({
  title,
  desc,
  image,
  link
}) {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition">
      
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-50 object-cover rounded-lg mb-4"
        />
      )}

      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm mb-4">{desc}</p>

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="bg-white text-black px-4 py-2 rounded-lg text-sm"
        >
          View Certificate
        </a>
      )}
    </div>
  );
}