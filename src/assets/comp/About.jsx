import { FaCode, FaLaptopCode, FaRocket } from "react-icons/fa";

function About() {
  return (
      <section id="about" className="py-20 bg-slate-900">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-blue-500">Me</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A passionate MERN Stack Developer who loves building
            modern, responsive and user-friendly web applications.
          </p>

        </div>


        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* Text */}

          <div>

            <h3 className="text-3xl font-semibold mb-5">
              MERN Stack Developer 🚀
            </h3>


            <p className="text-gray-400 leading-8 mb-5">
              I am Anshuman Chaubey, a MERN Stack Developer who
              enjoys creating full-stack web applications using
              React, Node.js, Express and MongoDB.
            </p>


            <p className="text-gray-400 leading-8">
              I have completed my MERN Stack training and worked on
              projects like Weather App, Gym Tracker and E-Commerce
              applications. I continuously improve my skills by
              learning new technologies.
            </p>


          </div>



          {/* Cards */}

          <div className="grid gap-5">


            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">

              <FaCode className="text-blue-500 text-4xl mb-4"/>

              <h4 className="text-xl font-bold mb-2">
                Clean Code
              </h4>

              <p className="text-gray-400">
                Writing reusable and maintainable React components.
              </p>

            </div>



            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">

              <FaLaptopCode className="text-blue-500 text-4xl mb-4"/>

              <h4 className="text-xl font-bold mb-2">
                Full Stack Development
              </h4>

              <p className="text-gray-400">
                Building complete applications with frontend and backend.
              </p>

            </div>




            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition">

              <FaRocket className="text-blue-500 text-4xl mb-4"/>

              <h4 className="text-xl font-bold mb-2">
                Continuous Learning
              </h4>

              <p className="text-gray-400">
                Always exploring new tools and technologies.
              </p>

            </div>


          </div>


        </div>


      </div>

    </section>
  );
}

export default About;