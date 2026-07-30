import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-5">

        <div>
          <h2 className="text-2xl font-bold text-blue-500">
            Anshuman.
          </h2>

          <p className="text-gray-400 mt-2">
            MERN Stack Developer
          </p>
        </div>

        <div className="flex gap-5 text-2xl">

          <a
            href="https://github.com/anshumanchaubey21-jpg"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-500 transition"
          >
            <FaGithub />
          </a>

          <a
            href="#"
            className="hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </a>

        </div>

        <p className="text-gray-400 text-center">
          Made with <FaHeart className="inline text-red-500" /> by Anshuman © 2026
        </p>

      </div>
    </footer>
  );
}

export default Footer;