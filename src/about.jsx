export default function About() {
    return (
        <section id="about" className="about">
            <p className="section-number">01 / ABOUT</p>
            <h2>About Denia</h2>

            <p>Denia, a Department of Voidmatters student at Startorch Academy, has a "gentle" smile for one and all, and is liable to make witticisms.</p>

            <p>Though a professional slacker, she's a <b>keen observer</b>. The sight of smiling faces around her always warms her heart.</p>

            <button className="btn" onClick={() => document.getElementById("skills").scrollIntoView({ behavior: "smooth" })}>
                See her skills
            </button>
        </section>
    );
}
