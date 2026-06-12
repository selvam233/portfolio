import SectionTitle from "../components/SectionTitle";
import { certificates } from "../data/certificates";

export default function Certifications() {
  return (
    <section className="py-20 bg-white" id="certifications">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="Certifications" />

        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-gray-50 p-6 rounded-xl shadow-sm"
            >
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <h3 className="text-lg font-semibold">
                {cert.title}
              </h3>

              <p className="text-sm text-gray-600">
                {cert.issuer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}