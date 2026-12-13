import "server-only";

import {
  enviarAvisoResend,
  type AvisoAdministrativo,
} from "@/lib/email/resend";

export async function enviarAvisoAdministrativo(
  aviso: AvisoAdministrativo,
): Promise<void> {
  await enviarAvisoResend(aviso, {
    apiKey: process.env.RESEND_API_KEY,
    recipient: process.env.CONTACT_TO_EMAIL,
    sender: process.env.CONTACT_FROM_EMAIL,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  });
}
