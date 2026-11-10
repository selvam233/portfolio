import SectionTitle from "../components/SectionTitle";

export default function Experience() {
  return (
    <section className="py-20 bg-white" id="experience">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="Experience" />

        <div className="space-y-6">

          {/* Accord Software & Systems - Full Stack Internship (current) */}
          <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full font-medium">
                Software Developer Intern (Full Stack)
              </span>

              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                Accord Software &amp; Systems Private Limited
              </span>

              <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm font-medium">
                Oct 2026 – Present
              </span>
            </div>

            <p className="text-sm text-gray-700 font-medium mb-2">
              Enterprise Skill Management &amp; Approval Platform
            </p>

            <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-500 leading-relaxed">
              <li>
                Engineering a scalable full stack skill management and approval
                platform serving 100+ employees using React.js, Node.js,
                Express.js, and MySQL.
              </li>
              <li>
                Architecting secure RESTful APIs with JWT authentication and
                granular multi-role RBAC (Employee, Manager, HR) across a
                multi-level reporting hierarchy.
              </li>
              <li>
                Modeling relational MySQL schemas for a Draft → Pending →
                Approved approval workflow, with automated Nodemailer alerts and
                CSV/Excel reporting.
              </li>
              <li>
                Developing modular React.js components (Hooks, Context API,
                Axios) powering interactive dashboards and protected routes, and
                validating APIs with Postman.
              </li>
            </ul>
          </div>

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
