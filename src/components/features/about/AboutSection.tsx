import "./AboutSection.css"

type AboutSectionProp = {
    skills: string[]
}

function AboutSection({skills} : AboutSectionProp){
    return(
        <div className="container">
            <section className="about-card">
                <div className="about-text">
                    <h2>Who am I?</h2>
                    <p>Software engineering graduate from ÉTS (Aug. 2026) with 5+ years of experience shipping software, from internal tools used daily by CRA agents, to React/Next.js interfaces at a startup, to a native mobile parking app for Montréal. I enjoy turning rough prototypes into fast, polished products.</p>    
                </div>
                <div className="about-stack">
                    <h3>Core stack</h3>
                    <ul className="skill-list">
                        {skills.map((item) => (
                            <li key={item} className="skill-chip">{item}</li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    )
}

export default AboutSection