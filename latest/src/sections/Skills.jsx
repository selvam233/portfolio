import SectionTitle from "../components/SectionTitle";

export default function Skills() {
  const skills = {
    "Frontend": ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
    "Backend": ["Java", "Spring Boot", "Node.js", "Express.js"],
    "Database": ["MySQL", "MongoDB"],
    "AI/ML": ["Python", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "Keras", "Jupyter Notebook", "Google Colab", "Gen AI"],
    "Tools": ["Git", "GitHub", "Postman", "VS Code"," IntelliJ IDEA","ercel", "Docker", "Jenkins","AWS"],
    "Concepts": ["OOPs", "Data Structures", "Algorithms", "System Design Principles", "RESTful APIs", "Microservices", "MVC Architecture", "Spring AI","Networking fundamentals", "Cloud Computing Basics", "Containerization with Docker", "CI/CD Pipelines", "Agile Methodologies"]
  };

  return (
    <section className="py-20 bg-white" id="skills">
      <div className="max-w-6xl mx-auto px-6">

        {/* Skills Heading in Blue */}
        <div className="text-center text-blue-600">
          <SectionTitle title="Skills" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-gray-50 p-6 rounded-xl shadow-sm">
              
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                {category}
              </h3>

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