import profile from "../assets/profile.png";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white pt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
            Hi, I’m <span className="text-blue-600">Selvam M</span>
          </h1>

          <p className="mt-4 text-lg text-gray-700 font-bold">
            Full Stack  Developer | Java | | MERN Stack | AI & ML Enthusiast
          </p>

          <p className="mt-4 text-green-800 font-bold">
          I design and develop scalable web applications and intelligent systems using modern technologies, focusing on performance, usability, and real-world impact.
          </p>
        </div>

        <div className="flex-1 flex justify-center">
          <img
            src={profile}
            alt="profile"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full shadow-lg"
          />
        </div>

      </div>
    </section>
  );
}