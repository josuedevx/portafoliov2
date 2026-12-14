import { Input, HStack, Text, Textarea, VStack } from "@chakra-ui/react";

const fields = [
  { name: "name", label: "Nombre", placeholder: '"Tu nombre"' },
  { name: "email", label: "Correo", placeholder: '"tu@correo.com"' },
  { name: "subject", label: "Asunto", placeholder: '"Asunto del mensaje"' },
];

const ContactForm = ({
  setMessageLines,
  disabled,
}: {
  setMessageLines: (lines: number) => void;
  disabled: boolean;
}) => (
  <VStack align="stretch" w="full">
    {fields.map(({ name, label, placeholder }) => (
      <HStack key={name} spacing={2} wrap="wrap">
        <Text color="#569CD6">const</Text>
        <Text as="label" htmlFor={name} color="#9CDCFE">
          {label}
        </Text>
        <Text color="#569CD6">=</Text>
        <Input
          id={name}
          name={name}
          type={name === "email" ? "email" : "text"}
          required
          isDisabled={disabled}
          variant="unstyled"
          flex="1 1 135px"
          minW={0}
          color="#CE9178"
          placeholder={placeholder}
          _placeholder={{ color: "gray.400" }}
          fontFamily="monospace"
        />
      </HStack>
    ))}
    <HStack spacing={2}>
      <Text color="#569CD6">const</Text>
      <Text as="label" htmlFor="message" color="#9CDCFE">
        Mensaje
      </Text>
      <Text color="#569CD6">=</Text>
    </HStack>
    <Textarea
      id="message"
      name="message"
      required
      isDisabled={disabled}
      variant="unstyled"
      color="#CE9178"
      placeholder='"Tu mensaje aquí..."'
      _placeholder={{ color: "gray.400" }}
      minH="32px"
      maxH="300px"
      rows={1}
      resize="none"
      lineHeight="27.48px"
      onInput={({ currentTarget }) => {
        currentTarget.style.height = "auto";
        currentTarget.style.height = currentTarget.scrollHeight + "px";
        setMessageLines(
          Math.ceil(Math.min(currentTarget.scrollHeight, 300) / 27.48),
        );
      }}
    />
  </VStack>
);

export default ContactForm;
