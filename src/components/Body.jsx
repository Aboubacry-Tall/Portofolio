import Intro from "./Intro";
import Projects from "./Projects";
import AboutMe from "./AboutMe";

export default function Body() {
  return (
    <main>
      <section id="intro">
        <Intro />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="aboutme">
        <AboutMe />
      </section>
    </main>
  );
}
