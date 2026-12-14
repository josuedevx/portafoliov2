import { Box, Heading, VStack, useColorModeValue } from "@chakra-ui/react";
import ThemeSwitcher from "../components/ThemeSwitcher";
const Theme = () => {
  const headingColor = useColorModeValue("syntax.keyword", "#0BCEAF");
  const bgColor = useColorModeValue("nightOwl.bg", "gray.800");

  return (
    <Box
      minH="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={4}
      bg={bgColor}
      transition="background-color 0.3s ease"
    >
      <VStack spacing={8} width="100%">
        <Heading
          color={headingColor}
          fontSize={{ base: "2xl", md: "3xl" }}
          textAlign="center"
        >
          Elige un tema de VSCode
        </Heading>
        <ThemeSwitcher />
      </VStack>
    </Box>
  );
};

export default Theme;
