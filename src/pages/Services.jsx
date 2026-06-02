import "./styles/Services.css";

export default function Services() {
  const customServices = [
    {
      name: "Frontend Architecture & UI Engineering",
      detail:
        "Building production-ready user interfaces with strict component modularity, fluid state orchestration, and performance-tuned asset rendering pipelines.",
      stack: ["React Core", "Next.js", "State Engines", "Design Tokens"],
    },
    {
      name: "Full-Stack System Design",
      detail:
        "Architecting robust backend services with secure API authorization protocols, efficient execution runtimes, and relational database layers.",
      stack: ["Node.js", "Express", "PostgreSQL", "SQL Layer"],
    },
    {
      name: "Custom Web Applications",
      detail:
        "End-to-end development of secure, scalable, and responsive web platforms engineered to automate complex business workflows and user data persistence.",
      stack: ["RESTful APIs", "JWT Auth", "Responsive UI", "CRUD Architecture"],
    },
  ];

  return (
    <div>
      <h2 className="section-title">Services Offered</h2>
      <div className="grid-display">
        {customServices.map((item, key) => (
          <div key={key} className="portfolio-card">
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
            <div className="tag-row">
              {item.stack.map((tag, i) => (
                <span key={i} className="custom-tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="hyperlink-row">
              <a href="#contact" className="card-link active-link">
                Inquire Now
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
