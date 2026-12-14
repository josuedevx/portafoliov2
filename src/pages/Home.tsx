import {
  Image,
  HStack,
  Button,
  Text,
  VStack,
  Flex,
  Box,
  keyframes,
  useColorModeValue,
} from "@chakra-ui/react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { aboutMe } from "../data/about";
import { featured } from "../projects";
import ProjectTech from "../components/Projects/ProjectTech";
import HomeItem from "../components/HomeItem";
import { homeData } from "../data/home";

interface Props {
  setPage: (page: string) => void;
}

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Home = ({ setPage }: Props) => {
  useEffect(() => {
    setPage("home.js");
  }, [setPage]);

  const accentColor = useColorModeValue("syntax.keyword", "#0BCEAF");
  const textColor = useColorModeValue("nightOwl.text", "whiteAlpha.900");
  const headingColor = useColorModeValue("nightOwl.text", "whiteAlpha.900");
  const cardBg = useColorModeValue(
    "rgba(1, 22, 39, 0.7)",
    "rgba(31, 36, 40, 0.7)",
  );
  const cardBorderColor = useColorModeValue(
    "rgba(126, 87, 194, 0.2)",
    "rgba(11, 206, 175, 0.2)",
  );

  const renderSection = (
    items: typeof homeData.contactInfo | typeof homeData.education,
  ) => (
    <Box
      p={6}
      borderRadius="xl"
      bg={cardBg}
      border="1px solid"
      borderColor={cardBorderColor}
      boxShadow="xl"
      width="100%"
      transition="all 0.3s"
      backdropFilter="blur(10px)"
    >
      <VStack spacing={4} align="stretch">
        {items.map((item, index) => (
          <HomeItem key={index} {...item} />
        ))}
      </VStack>
    </Box>
  );

  return (
    <>
      <Flex
        minHeight="100%"
        justify="space-around"
        align="center"
        direction={{ base: "column-reverse", lg: "row" }}
        px={{ base: 4, md: 8 }}
        py={8}
        gap={{ base: 8, md: 16 }}
      >
        <VStack
          minW={0}
          maxW="100%"
          alignItems={{ base: "center", lg: "flex-start" }}
          justify="center"
          spacing={4}
          animation={`${fadeIn} 0.5s ease-out`}
          color={textColor}
        >
          <Box textAlign={{ base: "center", lg: "left" }}>
            <Text
              fontSize={{ base: "2xl", md: "4xl" }}
              fontWeight="bold"
              letterSpacing="wide"
              color={headingColor}
            >
              JOSUÉ ÁLVAREZ RODRÍGUEZ
            </Text>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              fontWeight="bold"
              color={accentColor}
              mb={3}
            >
              Desarrollador Full Stack 👨🏻‍💻
            </Text>
            <Text maxW="540px">
              Construyo plataformas web en producción con React, Next.js,
              Node.js, PHP/Laravel y MySQL. Desarrollo APIs REST, autenticación,
              pagos con Stripe y productos SaaS de principio a fin.
            </Text>
            <HStack
              wrap="wrap"
              mt={3}
              justify={{ base: "center", lg: "start" }}
            >
              {[
                "JavaScript",
                "React",
                "Next.js",
                "Node.js",
                "PHP / Laravel",
                "MySQL",
                "APIs REST",
                "Stripe",
              ].map((label) => (
                <ProjectTech
                  key={label}
                  label={label}
                  borderColor={accentColor}
                />
              ))}
            </HStack>
            <HStack
              wrap="wrap"
              mt={4}
              justify={{ base: "center", lg: "start" }}
            >
              <Button
                size="sm"
                as={Link}
                to="/projects"
                bg={accentColor}
                color="gray.900"
              >
                Ver proyectos
              </Button>
              <Button
                size="sm"
                as="a"
                href={aboutMe.cvPath}
                download={aboutMe.cvFileNameAfterDownload}
              >
                Descargar CV
              </Button>
              <Button size="sm" as={Link} to="/contact">
                Contactar
              </Button>
            </HStack>
          </Box>

          {renderSection(homeData.contactInfo)}
          {renderSection(homeData.education)}
          {renderSection(homeData.social)}
        </VStack>

        <Box
          maxW="100%"
          flexShrink={0}
          width={{
            base: "250px",
            sm: "300px",
            md: "400px",
            lg: "39%",
            xl: "425px",
          }}
          position="relative"
          animation={`${fadeIn} 0.5s ease-out`}
        >
          <Box
            position="absolute"
            inset="0"
            borderRadius="50%"
            bgGradient={`radial(${accentColor}, transparent 70%)`}
            opacity={useColorModeValue("0.1", "0.15")}
            filter="blur(15px)"
          />
          <Image
            src={homeData.myImage}
            alt="Josué Álvarez Rodríguez"
            width={{ base: "250px", sm: "300px", md: "400px", lg: "425px" }}
            height="auto"
            borderRadius="50%"
            border="4px solid"
            borderColor={accentColor}
            transition="transform 0.3s"
            _hover={{ transform: "scale(1.02)" }}
          />
        </Box>
      </Flex>
      <Box
        mx={{ base: 4, md: 8 }}
        mb={8}
        p={6}
        borderRadius="xl"
        bg={cardBg}
        border="1px solid"
        borderColor={cardBorderColor}
        boxShadow="xl"
      >
        <HStack as={Link} to="/projects" spacing={4} color={accentColor}>
          <featured.icon size={32} />
          <Text fontWeight="bold">Proyecto destacado · {featured.name}</Text>
        </HStack>
        <Text mt={2}>{featured.description}</Text>
        <HStack mt={3} wrap="wrap">
          {featured.stack.map((label) => (
            <ProjectTech key={label} label={label} borderColor={accentColor} />
          ))}
        </HStack>
      </Box>
    </>
  );
};

export default Home;
