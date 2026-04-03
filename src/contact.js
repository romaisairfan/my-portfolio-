import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiUpwork } from 'react-icons/si';

function Contact() {
    return (
        <div id="contact" className="contact-section">
            <div className="contact-heading">
                Contact Me
            </div>
            <div className="contact-para">
                I am always open to new opportunities, collaborations, and projects where I can apply my skills and creativity.
                If you are looking for someone who is dedicated, reliable, and passionate about delivering quality results,
                feel free to reach out. You can contact me via email or phone, and I will respond as quickly as possible.
                Let’s connect and create something amazing together!
            </div>

            <div className="contact-icons">
                <a href="https://www.instagram.com/romaisaxhiekh" target="_blank" rel="noopener noreferrer">
                    <FaInstagram />
                </a>
                <a href="https://www.linkedin.com/in/romaisairfan" target="_blank" rel="noopener noreferrer">
                    <FaLinkedin />
                </a>
                <a href="https://github.com/romaisairfan" target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                </a>
                <a href="https://www.upwork.com/freelancers/~romaisairfan" target="_blank" rel="noopener noreferrer">
                    <SiUpwork />
                </a>
            </div>
        </div>
    )
}
export default Contact;
