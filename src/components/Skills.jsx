const Skills = () => {
  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React.js",
    "TypeScript",
    "Java",
    "SQL",
    "Git",
    "GitHub",
    "Tailwind CSS",
  ];

  return (
    <section id="skills" className="section">

      <h2>Skills</h2>

      <div className="skills">

        {skills.map((skill, index) => (
          <span key={index}>{skill}</span>
        ))}

      </div>

    </section>
  );
};

export default Skills;