import "./styles/projects.css";

export default function Projects() {
  const customProjects = [
    {
      name: "ThinkBoard Management Core",
      detail:
        "An elegant solution engineered for immediate user organization workflows, featuring custom client persistence mechanisms.",
      stack: ["React Core", "Local State Engines", "Custom CSS Variables"],
    },
    {
      name: "Employee Management System For Admin ",
      detail:
        "High throughput React based system configured with secure data architecture and token authorization protocols.",
      stack: ["Node js", "Postgre SQl", "SQL Layer"],
    },
  ];

  return (
    <div>
      <h2 className="section-title">Case Studies</h2>
      <div className="grid-display">
        {customProjects.map((item, key) => (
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
          </div>
        ))}
      </div>
    </div>
  );
}
