import { FaCode } from "react-icons/fa";
import { SiReact, SiPython } from "react-icons/si";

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
                        <SiPython className="icon" />
                        <h2>AI / ML Development</h2>
                    </div>
                    <p>
                        Building intelligent applications with Python, machine learning, RAG pipelines,
                        embeddings, and language models. I focus on turning data and AI models into
                        practical, accessible products.
                    </p>
                </div>

            </div>
        </div>
    )
}
export default Expertise;
