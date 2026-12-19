function Work() {
    return (
        <div id="work" className="work-section">
            <div className="work-heading">
                <span>My</span> <span>Work</span>
            </div>

            <div className="work-grid">
                <article className="project-card">
                    <div className="project-card-top rag-project">
                        <span className="project-number">01</span>
                        <div className="rag-preview">
                            <div className="rag-preview-sidebar">
                                <span>Stockwise</span>
                                <b>New conversation</b>
                                <i></i><i></i><i></i>
                                <em>Romesairfan</em>
                            </div>
                            <div className="rag-preview-chat">
                                <div className="rag-preview-topbar">
                                    <span>Workspace</span>
                                    <b>Phi-3 · RAG</b>
                                </div>
                                <strong>Inventory assistant</strong>
                                <div className="rag-preview-message">
                                    <i>AI</i>
                                    <b>Hi Romaisa! Ask me about stock levels, pricing, suppliers, or reordering.</b>
                                </div>
                                <div className="rag-preview-suggestions">
                                    <span>What needs reordering?</span>
                                    <span>Check stock levels</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="project-card-body">
                        <span className="project-type">AI Chat Interface</span>
                        <h3>RAG Inventory Chatbot</h3>
                        <p>
                            A polished React chat experience for a retail inventory assistant,
                            featuring conversation history, responsive navigation, loading states,
                            suggested questions, and RAG API integration.
                        </p>
                        <div className="project-tags">
                            <span>React</span>
                            <span>RAG</span>
                            <span>Phi-3</span>
                        </div>
                        <a
                            className="project-link"
                            href="https://github.com/romaisairfan/retail-inventory-rag-chatbot"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View project <span>↗</span>
                        </a>
                    </div>
                </article>

                <article className="project-card">
                    <div className="project-card-top style-project">
                        <span className="project-number">02</span>
                        <div className="style-preview">
                            <div className="style-preview-copy">
                                <span>SenseStyle</span>
                                <strong>AI</strong>
                            </div>
                            <div className="style-preview-app">
                                <div className="style-preview-nav">
                                    <span>My Wardrobe</span>
                                    <i>Outfits</i>
                                </div>
                                <b>Discover your style</b>
                                <div className="style-preview-outfit">
                                    <i></i><i></i><i></i>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="project-card-body">
                        <span className="project-type">In Progress</span>
                        <h3>SenseStyle AI</h3>
                        <p>
                            An AI-powered personal styling and wardrobe application for organizing
                            clothing, discovering outfit recommendations, and matching style choices
                            to preferences and occasions.
                        </p>
                        <div className="project-tags">
                            <span>AI</span>
                            <span>Machine Learning</span>
                            <span>React</span>
                        </div>
                        <a
                            className="project-link"
                            href="https://github.com/romaisairfan/SenseStyleAI"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View project <span>↗</span>
                        </a>
                    </div>
                </article>
            </div>
        </div>
    )
}
export default Work;
