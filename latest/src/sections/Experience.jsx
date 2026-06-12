import SectionTitle from "../components/SectionTitle";

export default function Experience() {
  return (
    <section className="py-20 bg-white" id="experience">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="Experience" />

        <div className="space-y-6">

          {/* MERN Internship */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                MERN Stack Development Intern
              </span>

              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full font-medium">
                Blackbucks Engineers
              </span>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              Completed a MERN Stack Development Internship using MongoDB,
              Express.js, React.js, and Node.js to build full stack web
              applications. Developed projects including a Task Manager App,
              Authentication System, and Student LMS Portal with JWT
              authentication, CRUD operations, and REST APIs. Worked on
              frontend-backend integration, responsive UI development, and
              database management while following scalable development
              practices.
            </p>
          </div>

          {/* Machine Learning Internship */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                Machine Learning Intern
              </span>

              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium">
                AICTE Virtual Internship
              </span>
            </div>

            <p className="text-sm text-gray-500 leading-relaxed">
              Completed a Machine Learning Internship by developing an Online
              Payment Fraud Detection System using Machine Learning algorithms
              to identify fraudulent transactions. Worked on data preprocessing,
              feature engineering, label encoding, and imbalance handling
              techniques to improve model performance. Implemented and evaluated
              Random Forest models using stratified train-test splitting and
              assessed performance through Precision, Recall, F1-Score, and
              Accuracy metrics.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}