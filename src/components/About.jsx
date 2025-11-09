export default function About() {
  return (
    <section id="about" className="section about-bg  text-center" data-aos="fade-up">
      <div className="container">
        <h2 className="fw-bold mb-4">About Me</h2>
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left side - Content */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Hi, I’m <span className="font-semibold text-gray-900">Piyush Singh</span>, 
              a dedicated web developer with over{" "}
              <span className="font-semibold text-blue-600">6 years of professional experience</span>{" "}
              crafting modern and user-focused digital experiences.
            </p>

            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I hold a <span className="font-semibold">Bachelor’s in Computer Applications (BCA)</span> 
              and a <span className="font-semibold">Master’s in Business Administration (MBA)</span>, 
              along with an <span className="font-semibold">Advanced Certificate in Web & Multimedia</span> 
              from TGC Animation.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              My journey started with design and web fundamentals, and over the years I’ve expanded 
              into full frontend development, focusing now on{" "}
              <span className="font-semibold text-blue-600">React.js</span> and modern web ecosystems.
              I’m passionate about building seamless, visually appealing, and accessible web solutions 
              that make an impact.
            </p>
          </div>

          {/* Right side - Clean circle placeholder (no illustration) */}
          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 opacity-80 flex items-center justify-center">
              <span className="text-white text-2xl font-semibold">Piyush</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
