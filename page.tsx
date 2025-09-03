export default function Home() {
  return (
    <main className="font-sans bg-white text-gray-900">
      {/* ===== NAVBAR ===== */}
      <header className="w-full fixed top-0 left-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-8">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 rounded-full bg-yellow-500"></div>
            NIMBUS
          </div>

          {/* Menu */}
          <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <a href="#" className="text-yellow-500 hover:text-black transition">
              Home
            </a>
            <a href="#" className="hover:text-yellow-500">Pages</a>
            <a href="#" className="hover:text-yellow-500">Blog</a>
            <a href="#" className="hover:text-yellow-500">Portfolio</a>
            <a href="#" className="hover:text-yellow-500">Shop</a>
            <a href="#" className="hover:text-yellow-500">Contacts</a>
          </nav>

          {/* Contact Button */}
          <a
            href="#"
            className="ml-6 px-5 py-2 bg-black text-white rounded-xl hover:bg-yellow-500 hover:text-black transition"
          >
            Contact Me
          </a>
        </div>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-8 md:px-20 relative overflow-hidden pt-28">
        {/* Background Effects */}
        <div className="absolute top-10 left-0 w-64 h-64 bg-black rounded-full blur-3xl opacity-10 -z-10"></div>
        <div className="absolute top-20 right-10 w-[400px] h-[400px] bg-yellow-400 rounded-[60%] rotate-12 -z-10"></div>

        {/* Left Content */}
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-snug">
            Hi! I’m <span className="text-black">Alfarisi Ilhami F</span> <br />
            <span className="text-yellow-500">Frontend Developer</span>
          </h1>
          <p className="text-gray-600 max-w-md">
            Product Designer and Digital Creative Director working in design field
            for 8 years so far. Specialized in UI/UX, Branding, and digital design.
          </p>

          <div className="text-sm space-y-1">
            <p>
              <span className="font-medium">Email:</span>{" "}
              <span className="text-gray-800">alfarisiilhamif@gmail.com</span>
            </p>
            <p>
              <span className="font-medium">Behance:</span>{" "}
              <span className="text-gray-800">behance.net/alfarisiNimbus2000</span>
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href="#"
              className="px-6 py-3 bg-yellow-500 text-white rounded-xl shadow hover:bg-yellow-600 transition"
            >
              Download CV
            </a>
            <a
              href="#"
              className="px-6 py-3 border border-gray-800 rounded-xl hover:bg-gray-100 transition"
            >
              Hire Me Now
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center mt-10 md:mt-0 relative">
          <div className="absolute w-[500px] h-[500px] bg-yellow-400 rounded-[40%] -z-10 top-1/2 -translate-y-1/2 right-0"></div>
          <img
            src="/zyro.png"
            alt="profile"
            className="rounded-2xl max-w-xs md:max-w-sm relative shadow-lg"
          />
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="px-8 md:px-20 -mt-10 relative z-10">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "UI/UX Designer", desc: "Website and mobile app design" },
            { title: "Photographer", desc: "Creative and portrait shots" },
            { title: "Freelancer", desc: "Available for remote work" },
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 bg-white shadow-md rounded-xl hover:shadow-xl hover:-translate-y-1 transition text-center"
            >
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== ABOUT ME ===== */}
      <section className="py-20 bg-gray-50 px-8 md:px-20">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-yellow-400 rounded-[60%] w-72 h-72 -z-10"></div>
            <img
              src="/keren.png"
              alt="profile2"
              className="max-w-sm rounded-xl relative shadow-lg"
            />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-5xl font-bold text-gray-800">Hi There!</h2>
            <p className="text-gray-600 leading-relaxed">
              Need Creative Design? <span className="font-semibold">I can help you!</span>
              <br />
              I’m a Product Designer and Digital Creative Director with 8 years of
              experience, specialized in <span className="font-medium">UI/UX</span>,{" "}
              <span className="font-medium">Branding</span>, and digital design.
            </p>
            <div className="flex gap-6 text-lg font-medium">
              <a href="#" className="text-gray-600 hover:text-yellow-500 flex items-center gap-2">
                
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="6" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17" cy="7" r="1.5" fill="currentColor"/>
                </svg>
                Instagram
              </a>
              <a href="#" className="text-gray-600 hover:text-yellow-500 flex items-center gap-2">
                
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <path d="M2 14c4.5-1.5 9.5-1.5 14 0" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 2c2.5 4.5 4.5 9.5 6 14" stroke="currentColor" strokeWidth="2"/>
                  <path d="M22 8c-4.5 1.5-9.5 1.5-14 0" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Dribbble
              </a>
              <a href="#" className="text-gray-600 hover:text-yellow-500 flex items-center gap-2">
               
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <rect x="2" y="6" width="8" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <rect x="14" y="10" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <rect x="16" y="7" width="4" height="2" rx="1" fill="currentColor"/>
                </svg>
                Behance
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section className="py-20 px-8 md:px-20">
        <h2 className="text-3xl font-bold mb-10">What My Design Skills Include</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {/* Progress Bars */}
          <div>
            {[
              { name: "Photoshop", level: "90%" },
              { name: "Illustrator", level: "85%" },
              { name: "Sketch", level: "70%" },
            ].map((skill) => (
              <div className="mb-6" key={skill.name}>
                <p className="flex justify-between mb-1 text-sm font-medium">
                  {skill.name} <span>{skill.level}</span>
                </p>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-yellow-500 h-3 rounded-full"
                    style={{ width: skill.level }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Skill Cards */}
          <div className="grid grid-cols-2 gap-6">
            {["UI/UX Design", "Graphic Design", "Motion Design", "Photo Retouch"].map((skill) => (
              <div
                key={skill}
                className="p-6 bg-white shadow-md rounded-xl text-center hover:shadow-lg hover:-translate-y-1 transition"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-yellow-100 flex items-center justify-center rounded-full text-2xl">
                  🎨
                </div>
                <p className="font-semibold">{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}