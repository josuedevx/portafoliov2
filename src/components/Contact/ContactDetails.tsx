import { VStack, Text, HStack, Link } from "@chakra-ui/react";
import { contactInfo } from "../../data/contact";

const ContactDetails = () => (
  <VStack align="stretch" color="#89B775">
    <Text>/**</Text>
    <Text pl={2}>
      * ¿Tienes una vacante o un proyecto en mente? Escríbeme y te respondo a la
      brevedad.
    </Text>
    {contactInfo.map(({ Icon, Label, Link: href }) => (
      <HStack pl={2} key={Label}>
        <Text>*</Text>
        <Icon size={14} />
        <Link href={href} overflowWrap="anywhere">
          {Label}
        </Link>
      </HStack>
    ))}
    <Text>*/</Text>
  </VStack>
);

export default ContactDetails;
