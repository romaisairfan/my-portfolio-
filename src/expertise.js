import { FaCode } from "react-icons/fa";
import { SiReact, SiDjango } from "react-icons/si";

function Expertise() {
    return (
        <div id="expertise" className="expertise-section">
            <h1 className="expertise-heading">MY EXPERTISE</h1>
            <div className="expertise-cards">

                <div className="expertise-card">
                    <div className="card-header">
                        <FaCode className="icon" />
                        <h2>Software Development</h2>
                    </div>
                    <p>
                        Experienced in both functional and OOP: Dart, Python, Java, JavaScript, TypeScript.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="card-header">
                        <SiReact className="icon" />
                        <h2>Frontend Dev, React, NextJS</h2>
                    </div>
                    <p>
                        Passionate about UI/UX.Development experience in HTML, CSS, JS, React and NextJS frameworks.
                    </p>
                </div>

                <div className="expertise-card">
                    <div className="card-header">
                        <SiDjango className="icon" />
                        <h2>Django Developer</h2>
                    </div>
                    <p>
                        Experienced in Python and Django for building robust backends, with a strong foundation in C++ and web development.
                        Skilled in crafting responsive frontends and managing databases using SQL.
                        I enjoy building scalable web applications and writing clean, maintainable code.
                    </p>
                </div>

            </div>
        </div>
    )
}
export default Expertise;
