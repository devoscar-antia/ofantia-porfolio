import styles from "./HeroStyles.module.css";
import heroImg from "../../assets/hero-img.png";
import sun from "../../assets/sun.svg";
import moon from '../../assets/moon.svg';
import twitterLight from "../../assets/twitter-light.svg";
import twitterDark from "../../assets/twitter-dark.svg";
import githubLight from "../../assets/github-light.svg";
import githubDark from "../../assets/github-dark.svg";
import linkedinLight from "../../assets/linkedin-light.svg";
import linkedinDark from "../../assets/linkedin-dark.svg";
import CV from "../../assets/CV.pdf";
import { useTheme } from "../../common/ThemeContext";

function Hero() {
  const { theme, toggleTheme } = useTheme();

  const themeIcon = theme === "light" ? sun : moon;
  const twitterIcon = theme === "light" ? twitterLight : twitterDark;
  const githubIcon = theme === "light" ? githubLight : githubDark;
  const linkedinIcon = theme === "light" ? linkedinLight : linkedinDark;

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.profileContainer}>
          <img
            src={heroImg}
            alt="Oscar Antia"
            className={styles.profilePicture}
          />
          <button onClick={toggleTheme} className={styles.themeToggle}>
            <img src={themeIcon} alt="Theme toggle icon" />
          </button>
        </div>

        <h1>Oscar Fredy Antia Chicaiza</h1>
        <h2>Software Engineer</h2>

        <div className={styles.socialLinks}>
          <a
            href="https://twitter.com/oscarantia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter Profile"
          >
            <img
              src={twitterIcon}
              alt="Twitter"
              className={styles.socialIcon}
            />
          </a>
          <a href="https://github.com/oscarantia" target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <img
              src={githubIcon}
              alt="GitHub"
              className={styles.socialIcon}
            />
          </a>
          <a
            href="https://linkedin.com/in/oscarantia"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <img
              src={linkedinIcon}
              alt="LinkedIn"
              className={styles.socialIcon}
            />
          </a>
        </div>

        <p className={styles.description}>
          Software Engineer con más de 3 años de experiencia en desarrollo web y
          móvil. Especializado en Angular, React y TypeScript. Experto en
          JavaScript, Tailwind CSS, microfrontends y bases de datos SQL/NoSQL.
          Manejo de APIs REST, Socket IO, backend con Python y Java, y servicios
          en la nube (AWS, Azure DevOps). Desarrollo en React Native y Flutter,
          y uso Power BI para análisis de datos. Enfocado en interfaces
          accesibles, optimización de rendimiento y entrega ágil de software de
          alto impacto.
        </p>

        <a href={CV} download>
          <button className={styles.hover}>Currículum</button>
        </a>
      </div>
    </section>
  );
}

export default Hero;
