import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";


function Contact() {

  return (

    <section id="contact" className="py-20 bg-slate-900">


      <div className="max-w-6xl mx-auto px-6">


        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold">

            Contact <span className="text-blue-500">Me</span>

          </h2>

          <p className="text-gray-400 mt-4">
            Feel free to connect with me for opportunities and collaborations.
          </p>

        </div>



        <div className="grid md:grid-cols-2 gap-10">


          {/* Contact Info */}

          <div className="space-y-6">


            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-5">

              <FaEnvelope className="text-blue-500 text-3xl"/>

              <div>
                <h3 className="font-bold text-xl">
                  Email
                </h3>

                <p className="text-gray-400">
                  anshumanchaubey21@gmail.com
                </p>
              </div>

            </div>



            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-5">

              <FaGithub className="text-blue-500 text-3xl"/>

              <div>
                <h3 className="font-bold text-xl">
                  Github
                </h3>

                <p className="text-gray-400">
                  github.com/anshumanchaubey21-jpg
                </p>
              </div>

            </div>



            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex items-center gap-5">

              <FaLinkedin className="text-blue-500 text-3xl"/>

              <div>
                <h3 className="font-bold text-xl">
                  LinkedIn
                </h3>

                <p className="text-gray-400">
                
                </p>
              </div>

            </div>



          </div>





          {/* Form */}

          <form className="bg-slate-800 p-8 rounded-2xl border border-slate-700">


            <input
            type="text"
            placeholder="Your Name"
            className="
            w-full
            mb-5
            p-4
            rounded-lg
            bg-slate-900
            border
            border-slate-700
            outline-none
            focus:border-blue-500
            "
            />



            <input
            type="email"
            placeholder="Your Email"
            className="
            w-full
            mb-5
            p-4
            rounded-lg
            bg-slate-900
            border
            border-slate-700
            outline-none
            focus:border-blue-500
            "
            />



            <textarea
            rows="5"
            placeholder="Your Message"
            className="
            w-full
            mb-5
            p-4
            rounded-lg
            bg-slate-900
            border
            border-slate-700
            outline-none
            focus:border-blue-500
            "
            ></textarea>



            <button
            type="submit"
            className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            py-4
            rounded-lg
            font-semibold
            transition
            "
            >

              Send Message

            </button>


          </form>



        </div>


      </div>


    </section>

  );

}


export default Contact;