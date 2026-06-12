import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <section className="py-20 bg-gray-50" id="about">
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center text-blue-600">
          <SectionTitle title="About Me" />
        </div>

        <div className="text-center max-w-3xl mx-auto font-bold">

          <p className="text-gray-800 text-lg leading-relaxed">
            Java Full Stack Developer with experience in designing and developing scalable web applications using Java, Spring Boot, and RESTful APIs. Skilled in building efficient backend systems and responsive front-end interfaces with a strong focus on performance and maintainability.
          </p>

          <p className="text-gray-800 text-lg leading-relaxed mt-6">
            Experienced in MERN stack development (MongoDB, Express.js, React, Node.js), delivering full-stack solutions with clean architecture, optimized performance, and user-friendly interfaces.
          </p>

          <p className="text-gray-800 text-lg leading-relaxed mt-6">
            AI & ML enthusiast with exposure to data preprocessing, model development, and evaluation techniques. Interested in applying machine learning concepts to build intelligent and data-driven applications that solve real-world problems.
          </p>

        </div>

      </div>
    </section>
  );
}