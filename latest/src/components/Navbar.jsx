import { Link } from "react-scroll";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SelvamResume from "../assets/projects/Selvam M_Resume.pdf";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-violet-900 text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold cursor-pointer">
          M Selvam
        </h1>

        <div className="hidden md:flex items-center gap-8 text-md">

          {["about", "skills", "projects", "experience", "contact"].map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={500}
              className="cursor-pointer font-bold hover:text-violet-300 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}

          <a
            href={SelvamResume}
            download
            className="bg-white text-violet-900 px-4 py-2 rounded-xl text-sm font-medium hover:scale-105 transition"
          >
            Resume
          </a>

          <a
            href="https://github.com/selvam233"
            target="_blank"
            rel="noreferrer"
            className="hover:text-violet-300 transition"
          >
            <FaGithub className="text-lg" />
          </a>

          <a
            href="https://www.linkedin.com/in/selvammdev"
            target="_blank"
            rel="noreferrer"
            className="hover:text-violet-300 transition"
          >
            <FaLinkedin className="text-lg" />
          </a>

        </div>
      </div>
    </nav>
  );
}