import { HStack, Text, useColorModeValue } from "@chakra-ui/react";
import { IconType } from "react-icons";

interface Props {
  Icon: IconType;
  Label: string;
  Link?: string;
}

const HomeItem = ({ Icon, Label, Link }: Props) => {
  // Theme-aware colors
  const defaultTextColor = useColorModeValue("nightOwl.text", "gray.300");
  const hoverColor = useColorModeValue("syntax.keyword", "#0BCEAF");

  return (
    <HStack
      spacing={3}
      textColor={defaultTextColor}
      opacity={1}
      cursor={Link ? "pointer" : "default"}
      transition="all 0.3s ease-in-out"
      _hover={
        Link
          ? {
              textColor: hoverColor,
              transform: "translateX(5px)",
            }
          : undefined
      }
      as="a"
      href={Link}
    >
      <Icon size={20} style={{ flexShrink: 0 }} />
      <Text overflowWrap="anywhere" fontSize="md" fontWeight="medium">
        {Label}
      </Text>
    </HStack>
  );
};

export default HomeItem;
