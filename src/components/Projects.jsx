export default function Projects() {
  const projects = [
    { name: "HireBrain", link: "https://hirebrain.com" },
    { name: "Integrate Ideas", link: "https://integrateideas.com" },
    { name: "Sightline", link: "https://sightline.mystagingwebsite.com" },
  ];

  return (
    <section id="projects" className="section bg-light text-center" data-aos="fade-up">
      <div className="container">
        <h2 className="fw-bold mb-5">Projects</h2>
        <div className="row g-4">
          {projects.map((p, i) => (
            <div key={i} className="col-md-4">
              <div className="project-card p-4 h-100 shadow-sm">
                <h5 className="fw-bold mb-3">{p.name}</h5>
                <p className="text-muted">View my live project demo below.</p>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary">
                  Visit Site
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
