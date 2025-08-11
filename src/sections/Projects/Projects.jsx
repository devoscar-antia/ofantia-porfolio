import React from "react";
import styles from "./ProjectsStyles.module.css";
import Viberr from "../../assets/viberr.png";
import freshBurger from "../../assets/fresh-burger.png";
import ProjectCard from "../../common/ProjectCard";


function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard src={Viberr} link="https://github.com/devoscar-antia/Ejecutapp_U"
          h3="Ejecutapp"
          p="Aplicacion Cognitiva"
        />

        <ProjectCard src={freshBurger} link="https://github.com/devoscar-antia/Ejecutapp_U"
          h3="Ejecutapp"
          p="Aplicacion Cognitiva"
        />
      </div>
    </section>
  );
}

export default Projects;
