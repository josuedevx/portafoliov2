import { VStack, Text } from "@chakra-ui/react";

const ContactCodeLines = ({ totalLines }: { totalLines: number }) => (
  <VStack
    aria-hidden="true"
    pr={2}
    borderRight="1px"
    borderColor="gray.600"
    color="gray.500"
    minW="40px"
    align="flex-end"
    flexShrink={0}
  >
    {Array.from({ length: totalLines }, (_, i) => (
      <Text key={i}>{i + 1}</Text>
    ))}
  </VStack>
);

export default ContactCodeLines;
