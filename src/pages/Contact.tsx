import { Box, Button, HStack, VStack, useToast } from "@chakra-ui/react";
import { FormEvent, useEffect, useState } from "react";
import { sendEmail } from "../utils/sendEmail";
import ContactDetails from "../components/Contact/ContactDetails";
import ContactCodeLines from "../components/Contact/ContactCodeLines";
import ContactForm from "../components/Contact/ContactForm";

interface Props {
  setPage: (page: string) => void;
}

const Contact = ({ setPage }: Props) => {
  useEffect(() => {
    setPage("contact.ts");
  }, [setPage]);
  const [messageLines, setMessageLines] = useState(1);

  const [loading, setLoading] = useState(false);
  const toast = useToast();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const form = event.currentTarget;
    setLoading(true);
    try {
      await sendEmail(new FormData(form));
      form.reset();
      form.querySelector("textarea")?.style.removeProperty("height");
      setMessageLines(1);
      toast({ title: "Mensaje enviado", status: "success", isClosable: true });
    } catch {
      toast({
        title: "No se pudo confirmar el envío",
        description: "Inténtalo de nuevo o escríbeme directamente por correo.",
        status: "error",
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box minHeight="100%" width="100%" fontFamily="monospace" pr="1rem">
      <form onSubmit={handleSubmit} aria-busy={loading}>
        <HStack align="flex-start" spacing={2} w="full">
          <ContactCodeLines totalLines={11 + messageLines} />
          <VStack align="stretch" w="full" minW={0}>
            <ContactDetails />
            <ContactForm disabled={loading} setMessageLines={setMessageLines} />
          </VStack>
        </HStack>
        <Button
          type="submit"
          isLoading={loading}
          loadingText="Enviando..."
          bg="#0BCEAF"
          color="gray.900"
          _hover={{ bg: "#09a88d" }}
          mt={4}
          ml={4}
        >
          Enviar mensaje
        </Button>
      </form>
    </Box>
  );
};

export default Contact;
