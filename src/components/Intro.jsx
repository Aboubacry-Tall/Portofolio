import IntroText from "./IntroText";
import IntroCanvas from "./IntroCanvas";
import "../css/Intro.css";

export default function Intro() {
  return (
    <section className="intro-section">
      <IntroText />
      <IntroCanvas />
    </section>
  );
}
