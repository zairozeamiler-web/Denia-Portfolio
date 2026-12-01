import { useState } from "react";

export default function SkillCard({ num, title, img, text, more }) {
    const [open, setOpen] = useState(false);
    return (
        <article className="skills-card">
            <span>{num}</span>
            <h3>{title}</h3>
            <img src={img} alt={title} className="skills-image" />
            <p>{text}</p>
            {open && <p className="details">{more}</p>}
            <button className="btn small" onClick={() => setOpen(!open)}>
                {open ? "Hide tip" : "Show tip"}
            </button>
        </article>
    );
}
