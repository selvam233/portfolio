export default function ProjectCard({ title, description, image, github, tech }) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
      <img src={image} alt={title} className="w-full h-48 object-cover" />

      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>

        <p className="text-gray-400 text-sm mb-3">
          {description}
        </p>

        {tech && (
          <p className="text-xs text-gray-500 mb-3">
            {tech.join(", ")}
          </p>
        )}

        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="text-blue-400 text-sm font-medium"
          >
            View Code →
          </a>
        )}
      </div>
    </div>
  );
}