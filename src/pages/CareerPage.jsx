import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import career from "../assets/career.avif";


const jobs = [
  {
    title: "2D Game Developer",
    type: "Full Time",
    location: "Remote",
  },
  {
    title: "UI/UX Designer (Gaming)",
    type: "Part Time",
    location: "India",
  },
  {
    title: "Game Tester",
    type: "Internship",
    location: "Remote",
  },
];

export default function CareerPage() {
  return (
  <>
 
    <div className="bg-[#0b0f2a] text-white overflow-hidden">
 <Navbar />
      {/* 🔥 HERO SECTION */}
      <section className="py-16 sm:py-20 text-center px-4 sm:px-6">
        <motion.h1
          className="text-3xl sm:text-5xl font-bold mb-4"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          Join Our Game Studio 🎮
        </motion.h1>

        <motion.p
          className="text-gray-300 max-w-xl mx-auto text-sm sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Build immersive 2D worlds and shape the future of gaming with us.
        </motion.p>
      </section>

      {/* 💼 JOB LISTINGS */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-center">
          Open Positions
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {jobs.map((job, i) => (
            <motion.div
              key={i}
              className="bg-white/10 backdrop-blur-lg p-5 sm:p-6 rounded-xl shadow-xl hover:scale-105 transition"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg sm:text-xl font-bold mb-2">
                {job.title}
              </h3>
              <p className="text-gray-300 text-sm">{job.type}</p>
              <p className="text-gray-400 text-sm">{job.location}</p>

              <button className="mt-4 w-full bg-red-500 py-2 rounded hover:bg-red-600 transition">
                Apply
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🌟 WHY JOIN US */}
     <section
          className=" 
            min-h-[400px] md:min-h-[500px] 
            bg-cover bg-center p-16
          "
          style={{ backgroundImage: `url(${career})` }}
        >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <motion.h2
            className="text-2xl sm:text-5xl font-bold mb-10 text-center"
            initial={{ y: -40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Why Join Us
          </motion.h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              {
                title: "Creative Freedom",
                desc: "Work on unique 2D game worlds and ideas.",
              },
              {
                title: "Passionate Team",
                desc: "Collaborate with talented game creators.",
              },
              {
                title: "Flexible Work",
                desc: "Remote-friendly and flexible schedules.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="bg-white/10 backdrop-blur-lg p-5 sm:p-6 rounded-xl shadow-xl"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 📝 APPLICATION FORM */}
      <section className="py-14 sm:py-16 px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">
          Apply Now
        </h2>

        <motion.form
          className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg p-6 sm:p-8 rounded-xl shadow-xl"
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 mb-4 rounded bg-white text-black outline-none"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 mb-4 rounded bg-white text-black outline-none"
          />

          <input
            type="file"
            className="w-full p-3 mb-4 rounded bg-white text-black"
          />

          <textarea
            placeholder="Why should we hire you?"
            className="w-full p-3 mb-4 rounded bg-white text-black outline-none"
            rows="4"
          />

          <button className="w-full bg-red-500 py-3 rounded hover:bg-red-600 transition">
            Submit Application
          </button>
        </motion.form>
      </section>

    </div>
    <Footer />
  </>
  );
}