import { motion } from "motion/react";

export interface ProjectInterface {
  name: string;
  description: string;
  technologies: string[];
  image: string;
  url: string;
}

type Props = {
  projects: ProjectInterface[];
  worldOffsetX: number;
  worldSection: number;
};

export default function Project({
  projects,
  worldOffsetX,
  worldSection,
}: Props) {
  
  const SCREEN_WIDTH = window.innerWidth;

  return (
    <>
      {projects.map((project, idx) => {
        const sectionX = idx * SCREEN_WIDTH;
        const screenX = sectionX + worldOffsetX;

        // Só renderiza secções próximas
        if (Math.abs(screenX) > SCREEN_WIDTH * 1.5) return null;

        const isActive = idx === worldSection;

        return (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{
              opacity: isActive ? 1 : 0.2,
              scale: isActive ? 1 : 0.95,
              x: screenX,
            }}
            transition={{
              type: "spring",
              bounce: 0.8,
              stiffness: 100,
              damping: 12,
            }}
            className="absolute top-0 bottom-0 w-screen grid place-items-center pointer-events-none"
            style={{
              opacity: isActive ? 1 : 0,
            }}
          >
            <section className="text-center">
              <h1 className="text-5xl font-bold">{project.name}</h1>
              <h4 className="text-xl">{project.description}</h4>
              <img
                src={project.image}
                alt={project.name}
                className="max-w-md mx-auto mt-4"
              />
              <ul className="mt-2">
                {project.technologies.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
              <a href={project.url} className="text-blue-600 underline">
                Visit
              </a>
            </section>
          </motion.div>
        );
      })}
    </>
  );
}
