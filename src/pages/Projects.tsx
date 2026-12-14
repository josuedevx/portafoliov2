import { SimpleGrid, keyframes } from "@chakra-ui/react";
import { useEffect } from "react";
import Project from "../components/Projects/Project";
import { projects } from "../projects";

interface Props {
  setPage: (page: string) => void;
}

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Projects = ({ setPage }: Props) => {
  useEffect(() => {
    setPage("projects.json");
  }, [setPage]);

  return (
    <SimpleGrid
      columns={{ base: 1, md: 2, xl: 3 }}
      padding={{ base: 4, md: 10 }}
      spacing={6}
      minWidth={"100%"}

      animation={`${fadeIn} 0.5s ease-out`}
    >
      {projects.map((project) => (
        <Project
          key={project.name}
          ImageURL={
            project.image &&
            import.meta.env.BASE_URL + "assets/" + project.image
          }
          Icon={project.icon}
          Role={project.role}
          Title={project.name}
          Description={project.description}
          Technologies={project.stack}
          Source={project.repo}
          Demo={project.demo}
        />
      ))}
    </SimpleGrid>
  );
};

export default Projects;
