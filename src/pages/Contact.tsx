import { Box, Button, HStack, VStack, Text } from "@chakra-ui/react";
import { FormEvent, useEffect, useState } from "react";
import { email } from "../data/contact";
import ContactDetails from "../components/Contact/ContactDetails";
import ContactCodeLines from "../components/Contact/ContactCodeLines";
import ContactForm from "../components/Contact/ContactForm";

interface Props {
  setPage: (page: string) => void;
}

function openDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(String(data.get("subject")));
  const body = encodeURIComponent(
    `${data.get("message")}\n\n${data.get("name")} · ${data.get("email")}`,
  );
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}

const Contact = ({ setPage }: Props) => {
  useEffect(() => {
    setPage("contact.ts");
  }, [setPage]);
  const [messageLines, setMessageLines] = useState(1);

  return (
    <Box minHeight="100%" width="100%" fontFamily="monospace" pr="1rem">
      <form onSubmit={openDraft}>
        <HStack align="flex-start" spacing={2} w="full">
          <ContactCodeLines totalLines={11 + messageLines} />
          <VStack align="stretch" w="full" minW={0}>
            <ContactDetails />
            <ContactForm setMessageLines={setMessageLines} />
          </VStack>
        </HStack>
        <Button
          type="submit"
          bg="#0BCEAF"
          color="gray.900"
          _hover={{ bg: "#09a88d" }}
          mt={4}
          ml={4}
        >
          Abrir en mi correo
        </Button>
        <Text m={4} fontSize="sm">
          Revisa y envía el mensaje desde tu aplicación de correo.
        </Text>
      </form>
    </Box>
  );
};

export default Contact;
