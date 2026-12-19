function Certificate() {
    return (
        <section id="certificate" className="certificate-section">
            <div className="certificate-heading-wrap">
                <span className="certificate-label">Selected credentials</span>
                <h2 className="certificate-heading">Certificates</h2>
            </div>

            <div className="certificate-grid">
                <article className="certificate-card">
                    <img
                        src="/my-portfolio-/ibm-generative-ai-certificate.jpeg"
                        alt="IBM SkillsBuild Completion Certificate for Foundations in Generative AI"
                    />
                    <div className="certificate-content">
                        <span>IBM SkillsBuild</span>
                        <h3>Foundations in Generative AI</h3>
                        <p>Completed 5 Aug 2026 · 1 learning hour</p>
                    </div>
                </article>

                <article className="certificate-card">
                    <img
                        src="/my-portfolio-/google-ai-fundamentals-certificate.jpeg"
                        alt="Google AI Fundamentals course certificate"
                    />
                    <div className="certificate-content">
                        <span>Google · Coursera</span>
                        <h3>AI Fundamentals</h3>
                        <p>Course certificate · 14 Aug 2026</p>
                    </div>
                </article>
            </div>
        </section>
    )
}
export default Certificate;