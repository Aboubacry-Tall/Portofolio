import "../css/Contact.css";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Say hello</h2>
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
              required 
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea 
              id="message" 
              name="message" 
              rows="6"
              placeholder="Enter your message"
            ></textarea>
          </div>
          
          <button type="submit" className="send-message-btn">
            Send message
            <div className="btn-cut"></div>
          </button>
        </form>
      </div>
    </section>
  );
}
