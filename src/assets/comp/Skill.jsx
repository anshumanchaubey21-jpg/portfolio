import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiBootstrap,
  SiPostman,
} from "react-icons/si";


function Skills() {

  const skills = [
    {
      name: "HTML",
      icon: <FaHtml5 />,
    },
    {
      name: "CSS",
      icon: <FaCss3Alt />,
    },
    {
      name: "JavaScript",
      icon: <FaJs />,
    },
    {
      name: "React JS",
      icon: <FaReact />,
    },
    {
      name: "Node JS",
      icon: <FaNodeJs />,
    },
    {
      name: "Express JS",
      icon: <SiExpress />,
    },
    {
      name: "MongoDB",
      icon: <SiMongodb />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss />,
    },
    {
      name: "Bootstrap",
      icon: <SiBootstrap />,
    },
    {
      name: "Git & Github",
      icon: <FaGitAlt />,
    },
    {
      name: "Postman",
      icon: <SiPostman />,
    },
  ];


  return (

    <section id="skills" className="py-20 bg-slate-900">


      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold">

            My <span className="text-blue-500">Skills</span>

          </h2>

          <p className="text-gray-400 mt-4">
            Technologies and tools I use to build applications.
          </p>

        </div>



        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">


          {
            skills.map((skill,index)=>(

              <div
              key={index}
              className="
              bg-slate-800
              border
              border-slate-700
              rounded-2xl
              p-6
              flex
              flex-col
              items-center
              justify-center
              hover:border-blue-500
              hover:-translate-y-2
              transition
              duration-300
              "
              >


                <div className="text-blue-500 text-5xl mb-4">

                  {skill.icon}

                </div>


                <h3 className="text-lg font-semibold">

                  {skill.name}

                </h3>


              </div>

            ))
          }


        </div>


      </div>


    </section>

  );

}


export default Skills;