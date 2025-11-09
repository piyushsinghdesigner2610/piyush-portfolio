import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaWordpress,
  FaFigma,
} from "react-icons/fa";

export default function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 className="text-danger" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-primary" /> },
    { name: "JavaScript", icon: <FaJs className="text-warning" /> },
    { name: "React.js", icon: <FaReact className="text-info" /> },
    { name: "Bootstrap", icon: <FaBootstrap className="text-purple" /> },
    { name: "WordPress", icon: <FaWordpress className="text-primary" /> },
    { name: "Figma", icon: <FaFigma className="text-danger" /> },
  ];

  return (
    <section id="skills" className="skills-section py-5 bg-light">
      <div className="container text-center" data-aos="fade-up">
        <h2 className="fw-bold mb-5 text-dark">Skills & Tools</h2>
        <div className="row g-4 justify-content-center">
          {skills.map((skill, i) => (
            <div key={i} className="col-6 col-md-4 col-lg-3">
              <div className="skill-card p-4 shadow-sm">
                <div className="icon mb-3 fs-1">{skill.icon}</div>
                <h6 className="fw-semibold">{skill.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
