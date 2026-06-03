export default function Skills() {
  const skills = [
    { name: "HTML", level: "7/10" },
    { name: "CSS", level: "4/10" },
    { name: "JavaScript", level: "1/10" },
    { name: "React", level: "1/10" },
    { name: "Next.js", level: "1/10" },
    { name: "C#", level: "4/10" },
    { name: "Java", level: "1/10" },
    { name: "Python", level: "5/10" },
    { name: "SQL/MySQL", level: "6/10" },
    { name: "Git/GitHub", level: "2/10" },
    { name: "Linux", level: "3/10" },
    { name: "Networking", level: "7/10" },
    { name: "Cisco Packet Tracer", level: "8.5/10" },
  ];

  return (
    <div className="fade-in">
      <h1 className="page-title">Skills</h1>

      <div className="grid">
        {skills.map((skill, index) => (
          <div className="card" key={index}>
            <h3>{skill.name}</h3>
            <p>Proficiency: {skill.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
}