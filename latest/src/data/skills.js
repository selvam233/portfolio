import SectionTitle from "../components/SectionTitle";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section className="py-20 bg-white" id="skills">
      <div className="max-w-6xl mx-auto px-6">

        <SectionTitle title="Skills" />

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-gray-50 p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold mb-4">{category}</h3>

              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}