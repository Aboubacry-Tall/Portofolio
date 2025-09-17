import { Link } from "react-router-dom";
import "../css/AboutMe.css";

export default function AboutMe() {
  return (
    <section className="aboutme-section">
      <h2>Hi there</h2>
      <p>
        I'm <strong>Aboubacry</strong>, a dedicated Senior Web Developer specializing in React, Next.js, and Node.js. Over the past eight years, I've built and deployed 25+ high-performing websites and web applications, driving measurable results for clients across industries.
      </p>
      <p>
        I focus on crafting <strong>responsive</strong>, scalable, and visually engaging experiences that align with real business goals, blending innovation with performance.
      </p>
      <h3>Highlights:</h3>
      <ul>
        <li><strong>Full-Stack Expertise:</strong> Skilled in modern JavaScript frameworks, REST APIs, and database integration for complete end-to-end solutions.</li>
        <li><strong>Performance & SEO Focus:</strong> Proven ability to optimize load times, accessibility, and search rankings to maximize impact.</li>
        <li><strong>Client-Centric Approach:</strong> Deep understanding of client requirements to deliver tailored, success-driven solutions.</li>
      </ul>
      <p>
        I'm passionate about pushing the boundaries of web development and am excited for the next challenge!
      </p>
      <Link to="/contact" className="modern-btn">Send me a message</Link>
    </section>
  );
}
