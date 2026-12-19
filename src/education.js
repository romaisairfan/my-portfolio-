
function Education() {
    return (
        <section id="education" className="education-section">
            <div className="education-heading-wrap">
                <span className="education-label">Academic background</span>
                <h2 className="section-title">Education</h2>
            </div>
            <div className="education-grid">
                <article className="education-card education-card-featured">
                    <span className="education-year">2023 — Present</span>
                    <div>
                        <span className="education-degree">Bachelor of Science</span>
                        <h3>Computer Science</h3>
                        <p>University of Lahore</p>
                    </div>
                    <strong className="education-grade">3.73 CGPA</strong>
                </article>

                <article className="education-card">
                    <span className="education-year">2021 — 2023</span>
                    <div>
                        <span className="education-degree">Intermediate</span>
                        <h3>Pre-Engineering</h3>
                        <p>Strong analytical and problem-solving foundation</p>
                    </div>
                </article>

                <article className="education-card">
                    <span className="education-year">2019 — 2021</span>
                    <div>
                        <span className="education-degree">Matriculation</span>
                        <h3>Computer Science</h3>
                        <p>Foundation in mathematics and computer science</p>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default Education;
