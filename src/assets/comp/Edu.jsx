function Education() {

  const education = [
    {
      title: "Bachelor of Commerce (Hons)",
      institute: "Maharishi Dayanand University (MDU)",
      year: "2023 - 2026",
      description:
        "Currently pursuing B.Com (Hons) and developing technical skills alongside academics."
    },

    {
      title: "MERN Full Stack Development Course",
      institute: "Full Stack Training Program",
      year: "Completed",
      description:
        "Completed MERN Stack training covering HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB, REST APIs and Git."
    }
  ];


  return (

    <section id="education" className="py-20 bg-slate-900">

      <div className="max-w-5xl mx-auto px-6">


        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold">

            My <span className="text-blue-500">Education</span>

          </h2>

          <p className="text-gray-400 mt-4">
            My academic background and technical learning journey.
          </p>

        </div>



        <div className="relative border-l-2 border-blue-500 ml-4">


          {
            education.map((item,index)=>(

              <div
              key={index}
              className="mb-10 ml-8"
              >


                {/* Circle */}

                <span
                className="
                absolute
                -left-11px
                w-5
                h-5
                bg-blue-500
                rounded-full
                "
                ></span>



                <div
                className="
                bg-slate-800
                p-6
                rounded-2xl
                border
                border-slate-700
                hover:border-blue-500
                transition
                "
                >


                  <h3 className="text-2xl font-bold mb-2">

                    {item.title}

                  </h3>



                  <p className="text-blue-400 font-semibold mb-2">

                    {item.institute}

                  </p>



                  <p className="text-gray-400 mb-3">

                    {item.year}

                  </p>



                  <p className="text-gray-400 leading-7">

                    {item.description}

                  </p>


                </div>


              </div>


            ))
          }



        </div>


      </div>


    </section>


  );

}


export default Education;