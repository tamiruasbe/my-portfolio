import "./styles/About.css";

export default function About() {
  const technicalStack = [
    { skill: "Frontend React Architecture", proficiency: "92%" },
    { skill: "Node.js Platform Engines", proficiency: "88%" },
    { skill: "Relational/Document Systems", proficiency: "83%" },
    { skill: "Systems Programming (PostGreSQL)", proficiency: "78%" },
  ];

  return (
    <div className="about-wrapper">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="bio-block">
          <h3>My Engineering Philosophy</h3>
          <p>
            I focus on clean code, system efficiency, and intuitive
            architecture. My educational training allows me to translate complex
            problems into highly testable, scalable programmatic solutions.
          </p>
          <p>
            I enjoy optimizing asynchronous workflows, configuring custom
            environments, and continuous deployment automation.
          </p>
        </div>
        <div className="skills-block">
          <h3>Core Competencies</h3>
          {technicalStack.map((item, index) => (
            <div key={index} className="skill-metric">
              <div className="metric-labels">
                <span>{item.skill}</span>
                <span>{item.proficiency}</span>
              </div>
              <div className="metric-track">
                <div
                  className="metric-fill"
                  style={{ width: item.proficiency }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
