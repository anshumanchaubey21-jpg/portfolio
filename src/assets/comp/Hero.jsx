import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">

        {/* Left */}
        <div className="flex-1">

          <p className="text-blue-500 text-xl font-semibold mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Anshuman
            <span className="text-blue-500"> Chaubey</span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            MERN Stack Developer
          </h2>

          <p className="text-gray-400 leading-8 max-w-xl">
            Passionate MERN Stack Developer focused on building modern,
            responsive and user-friendly web applications using React,
            Node.js, Express and MongoDB.
          </p>

          <div className="flex gap-5 mt-8">

            <a
              href="/resume.pdf"
              download
              className="bg-blue-600 hover:bg-blue-700 px-7 py-4 rounded-xl font-semibold flex items-center gap-3"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="https://github.com/anshumanchaubey21-jpg"
              target="_blank"
              rel="noreferrer"
              className="border border-blue-500 px-7 py-4 rounded-xl hover:bg-blue-600 duration-300"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="#"
              className="border border-blue-500 px-7 py-4 rounded-xl hover:bg-blue-600 duration-300"
            >
              <FaLinkedin size={24} />
            </a>

          </div>

        </div>

        {/* Right */}

        <div className="flex-1 flex justify-center">

          <img
            src="/profile.png"
            alt="Anshuman"
            className="w-80 h-80 md:w-420px md:h-420px rounded-full object-cover border-8 border-blue-500 shadow-2xl shadow-blue-500/30"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;