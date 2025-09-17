import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "../css/ContactPage.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    email: "",
    message: ""
  });
  const { darkMode, toggleTheme } = useTheme();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // You can add email service integration here
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ email: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Header */}
      <header className="contact-header">
        <a href="/" className="back-link">
          ← Back to Portfolio
        </a>
        <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </header>

      {/* Main Content */}
      <main className="contact-main">
        <div className="contact-container">
          <h1 className="contact-title">Say hello</h1>
          <p className="contact-subtitle">
            I'm always interested in new opportunities and collaborations. 
            Feel free to reach out!
          </p>
          
          <div className="contact-separator">
            <div className="separator-line"></div>
            <div className="separator-cuts">
              <div className="cut-left"></div>
              <div className="cut-right"></div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Your email *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email}
                onChange={handleInputChange}
                required 
                placeholder="Enter your email"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                name="message" 
                value={formData.message}
                onChange={handleInputChange}
                rows="6"
                placeholder="Tell me about your project or just say hello!"
              ></textarea>
            </div>
            
            <button type="submit" className="send-message-btn">
              Send message
              <div className="btn-cut"></div>
            </button>
          </form>

          {/* Additional Contact Info */}
          <div className="contact-info">
            <h3>Other ways to connect</h3>
            {/* <div className="contact-methods">
              <div className="contact-method">
                <span className="method-label">Email:</span>
                <a href="https://businessjin0911@gmail.com" className="method-link" target="_blank">
                  businessjin0911@gmail.com
                </a>
              </div>
              <div className="contact-method">
                <span className="method-label">LinkedIn:</span>
                <a href="https://linkedin.com/in/Aboubacry Tall" target="_blank" rel="noopener noreferrer" className="method-link">
                  linkedin.com/in/Aboubacry Tall
                </a>
              </div>
              <div className="contact-method">
                <span className="method-label">GitHub:</span>
                <a href="https://github.com/businessjin0911-cyber" target="_blank" rel="noopener noreferrer" className="method-link">
                  github.com/businessjin0911-cyber
                </a>
              </div>
            </div> */}
          </div>
        </div>
      </main>
    </div>
  );
}
