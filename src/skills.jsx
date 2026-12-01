import { skills } from "./data.js";
import SkillCard from "./skillCard.jsx";

export default function Skills() {
    return (
        <section id="skills" className="skills-section">
            <p className="section-number">02 / SKILLS</p>
            <h2>Combat Skills</h2>
            <div className="skills-container">
                {skills.map((skill) => (
                    <SkillCard key={skill.num} {...skill} />
                ))}
            </div>
        </section>
    );
}
