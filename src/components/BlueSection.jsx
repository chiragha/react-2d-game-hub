import blueBg from "../assets/bluebg.avif";

export default function BlueSection() {
  return (
    <section
      className="
    relative w-full z-20
    min-h-[400px] md:h-[500px]  
    bg-cover bg-center 
    flex items-center
    py-16 pt-32 md:pt-24 md:py-0               
  "
      style={{
        backgroundImage: `url(${blueBg})`,
      }}
    >
      <div className="absolute top-0 left-0 w-full h-10 bg-[#yourBlueColor] z-30 md:hidden"></div>
      {/* CONTAINER */}
     <div className="
  max-w-6xl mx-auto w-full px-6 
  flex flex-col md:flex-row   // 👈 stack on mobile
  items-center justify-between
  gap-10
">
        {/* 📩 LEFT: GET IN TOUCH (OVERLAP CARD) */}
        <div className="w-full md:w-[420px] relative -mt-32 md:-mt-[26rem] md:-translate-y-40 z-20">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-lg font-semibold mb-2">Get in Touch</h2>

            <p className="text-sm text-gray-500 mb-4">
              I'm a paragraph. Click here to add your own text and edit me.
            </p>

            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="First name"
                className="w-1/2 border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Last name"
                className="w-1/2 border p-2 rounded"
              />
            </div>

            <input
              type="email"
              placeholder="Email"
              className="w-full border p-2 rounded mb-3"
            />

            <textarea
              placeholder="Leave us a message..."
              className="w-full border p-2 rounded mb-3"
            ></textarea>

            <button className="w-full bg-black text-white py-2 rounded">
              Submit
            </button>
          </div>
        </div>

        {/* 📬 RIGHT: NEWSLETTER */}
        <div className="w-full md:w-[360px] bg-red-500 p-6 rounded-xl shadow-lg text-white">
          <h3 className="text-lg font-semibold mb-3">
            Subscribe to our Newsletter
          </h3>

          <input
            type="email"
            placeholder="Email address"
            className="w-full p-2 rounded mb-3 text-black"
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" />
              Yes, subscribe me
            </label>

            <button className="bg-yellow-300 text-black px-4 py-2 rounded">
              Join
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
