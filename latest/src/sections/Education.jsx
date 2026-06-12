import SectionTitle from "../components/SectionTitle";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="Education" />

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-2">
            Bachelor of Technology (B.Tech)
          </h3>

          <p className="text-blue-600 font-semibold mb-1">
            Electronics and Communication Engineering
          </p>

          <p className="text-gray-500 mb-4">
            2022 – 2026
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              CGPA: 9.23/10
            </span>

            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
              Full Stack Development
            </span>

            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
              AI & ML
            </span>
          </div>

          <p className="text-gray-600 leading-relaxed">
            Pursued a Bachelor of Technology in Electronics and Communication
            Engineering with a strong academic record. Developed practical
            expertise in Full Stack Development, Artificial Intelligence, and
            Machine Learning through internships, projects, and continuous
            learning while building a solid foundation in core engineering
            concepts.
          </p>
        </div>
      </div>
    </section>
  );
}