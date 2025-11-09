import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import myImage from "../assets/design.jpg"; // adjust path if needed
export default function Hero() {
  return (
    <section id="home" className="hero-section py-5 d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Text */}
          <div className="col-lg-6" data-aos="fade-right">
            <h1 className="fw-bold display-5 mb-3 text-dark">
              Learn. Build. <span className="text-primary">Create!</span> 🚀
            </h1>
            <p className="lead text-muted">
              Hi, I’m <strong>Piyush Singh</strong> — a Frontend Developer who
              loves building interactive and modern web experiences using
              <strong> React.js</strong>, <strong>Bootstrap</strong>, and
              <strong> modern web tools</strong>.
            </p>
            <p className="text-muted mb-4">
              Currently exploring UI/UX design and enhancing web performance
              for real-world projects.
            </p>
            <h5 className="fw-semibold mb-3">Follow me on</h5>
            <div className="d-flex gap-3">
              <a href="https://www.linkedin.com/in/piyush-singh-a00803110?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" className="social-icon linkedin">
                <FaLinkedin size={28} />
              </a>
              <a href="https://github.com/piyushsinghdesigner2610" target="_blank" className="social-icon github">
                <FaGithub size={28} />
              </a>
              
            </div>
          </div>

          {/* Right Illustration */}
          <div className="col-lg-6 text-center mt-5 mt-lg-0" data-aos="fade-left">
            <img
              src={myImage}
              alt="Developer illustration"
              className="img-fluid hero-illustration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
