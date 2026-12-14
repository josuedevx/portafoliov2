import { email as receiver_email } from "../data/contact";

const endpoint =
  "https://email-sender-git-main-josuedevxs-projects.vercel.app/send";

export async function sendEmail(data: FormData) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: data.get("name"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      receiver_email,
    }),
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}
