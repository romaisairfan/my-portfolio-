
function Education() {
    return (
        <section id="education" className="education-section">
            <h2 className="section-title">🎓 Education</h2>
            <div className="timeline">

                <div className="timeline-item delay-1">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                        <h3>BSCS - University of Lahore</h3>
                        <span className="year">2023 - Present</span>
                        <p>
                            Currently pursuing Bachelor of Science in Computer Science with a{" "}
                            <b>3.70 CGPA</b>. Focused on software engineering, web development,
                            and emerging technologies.
                        </p>
                    </div>
                </div>

                <div className="timeline-item delay-2">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                        <h3>Intermediate (Pre-Engineering)</h3>
                        <span className="year">2021 - 2023</span>
                        <p>
                            Completed with strong performance, developing analytical and
                            problem-solving skills.
                        </p>
                    </div>
                </div>


                <div className="timeline-item delay-3">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                        <h3>Matriculation (Computer Science)</h3>
                        <span className="year">2019 - 2021</span>
                        <p>
                            Achieved solid foundation in Mathematics and Computer Science
                            subjects.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Education;
