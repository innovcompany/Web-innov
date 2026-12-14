import type { Locale } from "@/lib/i18n";

export type LegalSection = {
  heading?: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export type LegalDocument = {
  title: string;
  updated: string;
  back: string;
  versionLabel?: string;
  intro: readonly string[];
  sections: readonly LegalSection[];
  disclaimer: string;
};

export const privacyLegal: Readonly<Record<Locale, LegalDocument>> = {
  es: {
    title: "Política de privacidad",
    updated: "Última actualización: diciembre de 2026",
    back: "Volver al inicio",
    versionLabel: "Versión",
    intro: [
      "Esta política describe cómo INNOV.company trata los datos personales que se envían a través de los formularios de contacto y postulación de este sitio.",
    ],
    sections: [
      {
        heading: "1. Datos que recopilamos",
        paragraphs: [
          "Cuando completás el formulario de contacto, recibimos:",
        ],
        bullets: [
          "Nombre y apellido.",
          "Empresa (opcional).",
          "Email.",
          "Teléfono (opcional).",
          "Servicio de interés y descripción del proyecto.",
        ],
      },
      {
        paragraphs: [
          "Cuando enviás una postulación, recibimos tu nombre, email, teléfono (opcional), área de interés, mensaje (opcional), currículum en formato PDF o DOCX y la constancia de aceptación de esta política.",
        ],
      },
      {
        paragraphs: [
          "Registramos que aceptaste esta política, la fecha y hora del consentimiento, su versión y la referencia a esta página.",
          "También registramos datos técnicos mínimos asociados al envío, como la fecha y hora, el agente de usuario y un hash de la dirección IP (no la IP en texto plano). Estos datos se utilizan exclusivamente para seguridad y prevención de abuso.",
        ],
      },
      {
        heading: "2. Finalidad del tratamiento",
        paragraphs: [
          "Utilizamos los datos de contacto para responder tu consulta, evaluar la viabilidad del proyecto y mantener la comunicación comercial derivada. Utilizamos los datos de postulación y el currículum para evaluar tu perfil y, si corresponde, contactarte por oportunidades laborales. No utilizamos la información para envíos masivos ni para perfilado publicitario.",
        ],
      },
      {
        heading: "3. Conservación",
        paragraphs: [
          "Conservamos las consultas durante el tiempo necesario para atender el contacto y la eventual relación comercial, o hasta que solicites su eliminación. Conservamos las postulaciones y los currículums por un máximo de 12 meses desde su envío; cumplido ese plazo se eliminan de la base de datos y del almacenamiento privado mediante un proceso automático diario. Los registros técnicos de seguridad se conservan por períodos acotados.",
        ],
      },
      {
        heading: "4. Cesión a terceros",
        paragraphs: [
          "No vendemos ni cedemos datos personales a terceros con fines comerciales. Utilizamos proveedores de infraestructura y almacenamiento, como Supabase y Cloudflare, únicamente para operar el sitio, guardar la información y protegerla. El acceso se limita al equipo autorizado de INNOV.",
        ],
      },
      {
        heading: "5. Cookies",
        paragraphs: [
          "Este sitio no utiliza cookies de seguimiento publicitario ni herramientas de analítica de terceros. Sólo se utilizan cookies técnicas indispensables para el funcionamiento del panel administrativo, accesible únicamente al equipo autorizado.",
        ],
      },
      {
        heading: "6. Seguridad",
        paragraphs: [
          "Aplicamos medidas razonables para proteger la información: validación de datos y archivos en el servidor, acceso restringido al panel administrativo, currículums en un bucket privado sin acceso público, enlaces de descarga temporales, conexiones cifradas en producción y limitación de envíos para prevenir abusos.",
        ],
      },
      {
        heading: "7. Tus derechos",
        paragraphs: [
          "Podés solicitar el acceso, la rectificación o la eliminación de tus datos, así como oponerte a su tratamiento, escribiendo a nuestro canal de contacto. Responderemos en un plazo razonable.",
        ],
      },
      {
        heading: "8. Cambios",
        paragraphs: [
          "Podemos actualizar esta política para reflejar cambios en el sitio o en la normativa aplicable. La fecha de la última actualización se indica al inicio de esta página.",
        ],
      },
    ],
    disclaimer:
      "Este documento es una base informativa y no reemplaza el asesoramiento legal específico. Antes de publicar el sitio de forma definitiva, se recomienda su revisión por un profesional del derecho.",
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: December 2026",
    back: "Back to home",
    versionLabel: "Version",
    intro: [
      "This policy describes how INNOV.company handles the personal data submitted through this site's contact and application forms.",
    ],
    sections: [
      {
        heading: "1. Data we collect",
        paragraphs: ["When you complete the contact form, we receive:"],
        bullets: [
          "Full name.",
          "Company (optional).",
          "Email.",
          "Phone (optional).",
          "Service of interest and project description.",
        ],
      },
      {
        paragraphs: [
          "When you submit an application, we receive your name, email, phone number (optional), area of interest, message (optional), PDF or DOCX CV, and a record that you accepted this policy.",
        ],
      },
      {
        paragraphs: [
          "We record that you accepted this policy, the date and time of consent, its version and the reference to this page.",
          "We also record minimal technical data associated with the submission, such as date and time, user agent and a hash of the IP address (not the plain-text IP). This data is used exclusively for security and abuse prevention.",
        ],
      },
      {
        heading: "2. Purpose of processing",
        paragraphs: [
          "We use contact data to answer your inquiry, assess the feasibility of the project and maintain the resulting commercial communication. We use application data and your CV to assess your profile and contact you about relevant roles when appropriate. We do not use the information for mass mailings or advertising profiling.",
        ],
      },
      {
        heading: "3. Retention",
        paragraphs: [
          "We retain inquiries for as long as necessary to handle the contact and any resulting commercial relationship, or until you request their deletion. Applications and CVs are retained for up to 12 months after submission, then automatically deleted from the database and private storage by a daily process. Technical security logs are retained for limited periods.",
        ],
      },
      {
        heading: "4. Third-party disclosure",
        paragraphs: [
          "We do not sell or disclose personal data to third parties for commercial purposes. We use infrastructure and storage providers, including Supabase and Cloudflare, solely to operate the site, store information and protect it. Access is limited to INNOV's authorized team.",
        ],
      },
      {
        heading: "5. Cookies",
        paragraphs: [
          "This site does not use advertising tracking cookies or third-party analytics tools. Only technical cookies essential for the operation of the administrative panel are used, accessible only to authorized staff.",
        ],
      },
      {
        heading: "6. Security",
        paragraphs: [
          "We apply reasonable measures to protect information: server-side validation of data and files, restricted access to the administrative panel, CVs stored in a private bucket with no public access, temporary download links, encrypted production connections and submission rate limiting to prevent abuse.",
        ],
      },
      {
        heading: "7. Your rights",
        paragraphs: [
          "You may request access, rectification or deletion of your data, as well as object to its processing, by writing to our contact channel. We will respond within a reasonable period.",
        ],
      },
      {
        heading: "8. Changes",
        paragraphs: [
          "We may update this policy to reflect changes to the site or applicable regulations. The date of the last update is shown at the top of this page.",
        ],
      },
    ],
    disclaimer:
      "This document is an informative baseline and does not replace specific legal advice. Before publishing the site permanently, review by a legal professional is recommended.",
  },
  pt: {
    title: "Política de privacidade",
    updated: "Última atualização: dezembro de 2026",
    back: "Voltar ao início",
    versionLabel: "Versão",
    intro: [
      "Esta política descreve como a INNOV.company trata os dados pessoais enviados pelos formulários de contato e candidatura deste site.",
    ],
    sections: [
      {
        heading: "1. Dados coletados",
        paragraphs: ["Ao preencher o formulário de contato, recebemos:"],
        bullets: [
          "Nome completo.",
          "Empresa (opcional).",
          "E-mail.",
          "Telefone (opcional).",
          "Serviço de interesse e descrição do projeto.",
        ],
      },
      {
        paragraphs: [
          "Ao enviar uma candidatura, recebemos seu nome, e-mail, telefone (opcional), vaga de interesse, mensagem (opcional), currículo em PDF ou DOCX e o registro de aceitação desta política.",
          "Registramos a data e hora do consentimento, a versão da política e a referência a esta página. Também registramos dados técnicos mínimos, como agente do usuário e um hash do endereço IP, usados exclusivamente para segurança e prevenção de abusos.",
        ],
      },
      {
        heading: "2. Finalidade do tratamento",
        paragraphs: [
          "Usamos os dados de contato para responder à sua consulta e avaliar o projeto. Usamos os dados da candidatura e o currículo para avaliar seu perfil e entrar em contato sobre oportunidades profissionais. Não utilizamos essas informações para publicidade direcionada ou envios em massa.",
        ],
      },
      {
        heading: "3. Retenção",
        paragraphs: [
          "Mantemos as consultas pelo tempo necessário para atendê-las e conduzir eventual relação comercial, ou até que você solicite a exclusão. Candidaturas e currículos são mantidos por até 12 meses e depois excluídos automaticamente do banco de dados e do armazenamento privado.",
        ],
      },
      {
        heading: "4. Compartilhamento com terceiros",
        paragraphs: [
          "Não vendemos nem cedemos dados pessoais para fins comerciais. Utilizamos provedores de infraestrutura e armazenamento, como Supabase e Cloudflare, somente para operar o site, guardar informações e protegê-las. O acesso é limitado à equipe autorizada da INNOV.",
        ],
      },
      {
        heading: "5. Cookies",
        paragraphs: [
          "Este site não utiliza cookies de publicidade nem ferramentas de análise de terceiros. São utilizados apenas cookies técnicos essenciais ao painel administrativo, acessível exclusivamente à equipe autorizada.",
        ],
      },
      {
        heading: "6. Segurança",
        paragraphs: [
          "Aplicamos medidas razoáveis para proteger as informações: validação no servidor, acesso restrito ao painel administrativo, currículos em armazenamento privado sem acesso público, links temporários para download, conexões criptografadas em produção e limitação de envios para prevenir abusos.",
        ],
      },
      {
        heading: "7. Seus direitos",
        paragraphs: [
          "Você pode solicitar acesso, correção ou exclusão dos seus dados, bem como se opor ao tratamento, entrando em contato conosco. Responderemos em prazo razoável.",
        ],
      },
      {
        heading: "8. Alterações",
        paragraphs: [
          "Podemos atualizar esta política para refletir mudanças no site ou na legislação aplicável. A data da última atualização aparece no início desta página.",
        ],
      },
    ],
    disclaimer:
      "Este documento tem caráter informativo e não substitui aconselhamento jurídico específico. Recomenda-se a revisão por um profissional do direito antes da publicação definitiva do site.",
  },
};

export const termsLegal: Readonly<Record<Locale, LegalDocument>> = {
  es: {
    title: "Términos de uso",
    updated: "Última actualización: diciembre de 2026",
    back: "Volver al inicio",
    intro: [
      "Estos términos regulan el uso del sitio de INNOV.company. Al navegarlo, aceptás las condiciones descritas. Si no estás de acuerdo, te pedimos que no utilices el sitio.",
    ],
    sections: [
      {
        heading: "1. Objeto",
        paragraphs: [
          "El sitio presenta información sobre los servicios de desarrollo de software, sistemas, automatizaciones, integraciones y consultoría que ofrece INNOV.company, y permite enviar consultas a través de un formulario.",
        ],
      },
      {
        heading: "2. Uso permitido",
        paragraphs: [
          "Te comprometés a utilizar el sitio de forma lícita y a no realizar acciones que puedan dañar su funcionamiento, interferir con otros usuarios o intentar acceder sin autorización a áreas restringidas.",
        ],
      },
      {
        heading: "3. Información publicada",
        paragraphs: [
          "El contenido tiene carácter informativo y no constituye una oferta vinculante. Los proyectos propios de INNOV son productos que desarrollamos y utilizamos; las demos internas se identifican como tales y usan datos ficticios. No se publican datos de clientes. Cualquier propuesta comercial se formaliza por separado.",
        ],
      },
      {
        heading: "4. Propiedad intelectual",
        paragraphs: [
          "La marca, los textos, el diseño, el código y los elementos gráficos del sitio pertenecen a INNOV.company o se utilizan con autorización. No se permite su reproducción total o parcial sin consentimiento previo, salvo los usos permitidos por la ley.",
        ],
      },
      {
        heading: "5. Enlaces externos",
        paragraphs: [
          "El sitio puede incluir enlaces a plataformas de terceros. No somos responsables por su contenido, disponibilidad o políticas de privacidad.",
        ],
      },
      {
        heading: "6. Disponibilidad",
        paragraphs: [
          "Procuramos mantener el sitio disponible y actualizado, pero no garantizamos la ausencia de interrupciones, errores o indisponibilidades técnicas.",
        ],
      },
      {
        heading: "7. Limitación de responsabilidad",
        paragraphs: [
          "En la medida permitida por la ley, INNOV.company no será responsable por daños derivados del uso del sitio o de la imposibilidad de utilizarlo. Esta limitación no afecta derechos irrenunciables de los consumidores.",
        ],
      },
      {
        heading: "8. Modificaciones",
        paragraphs: [
          "Podemos actualizar estos términos en cualquier momento. La versión vigente es la publicada en esta página, con su fecha de actualización.",
        ],
      },
      {
        heading: "9. Contacto y legislación aplicable",
        paragraphs: [
          "Para consultas sobre estos términos podés escribir a nuestro canal de contacto. La interpretación de estos términos se rige por la legislación de la República Argentina.",
        ],
      },
    ],
    disclaimer:
      "Este documento es una base informativa y no reemplaza el asesoramiento legal específico. Antes de publicar el sitio de forma definitiva, se recomienda su revisión por un profesional del derecho.",
  },
  en: {
    title: "Terms of use",
    updated: "Last updated: December 2026",
    back: "Back to home",
    intro: [
      "These terms govern the use of the INNOV.company site. By browsing it, you accept the conditions described. If you do not agree, please do not use the site.",
    ],
    sections: [
      {
        heading: "1. Purpose",
        paragraphs: [
          "The site presents information about the software development, systems, automation, integration and consulting services offered by INNOV.company, and allows inquiries to be sent through a form.",
        ],
      },
      {
        heading: "2. Permitted use",
        paragraphs: [
          "You agree to use the site lawfully and not to take actions that may damage its operation, interfere with other users or attempt to access restricted areas without authorization.",
        ],
      },
      {
        heading: "3. Published information",
        paragraphs: [
          "The content is informative and does not constitute a binding offer. INNOV's own projects are products we develop and use; internal demos are identified as such and use fictional data. No client data is published. Any commercial proposal is formalized separately.",
        ],
      },
      {
        heading: "4. Intellectual property",
        paragraphs: [
          "The brand, texts, design, code and graphic elements of the site belong to INNOV.company or are used with authorization. Reproduction in whole or in part is not permitted without prior consent, except for uses permitted by law.",
        ],
      },
      {
        heading: "5. External links",
        paragraphs: [
          "The site may include links to third-party platforms. We are not responsible for their content, availability or privacy policies.",
        ],
      },
      {
        heading: "6. Availability",
        paragraphs: [
          "We strive to keep the site available and up to date, but we do not guarantee the absence of interruptions, errors or technical unavailability.",
        ],
      },
      {
        heading: "7. Limitation of liability",
        paragraphs: [
          "To the extent permitted by law, INNOV.company will not be liable for damages arising from the use of the site or the inability to use it. This limitation does not affect non-waivable consumer rights.",
        ],
      },
      {
        heading: "8. Modifications",
        paragraphs: [
          "We may update these terms at any time. The current version is the one published on this page, with its update date.",
        ],
      },
      {
        heading: "9. Contact and applicable law",
        paragraphs: [
          "For questions about these terms you can write to our contact channel. The interpretation of these terms is governed by the laws of the Argentine Republic.",
        ],
      },
    ],
    disclaimer:
      "This document is an informative baseline and does not replace specific legal advice. Before publishing the site permanently, review by a legal professional is recommended.",
  },
  pt: {
    title: "Termos de uso",
    updated: "Última atualização: dezembro de 2026",
    back: "Voltar ao início",
    intro: [
      "Estes termos regulam o uso do site da INNOV.company. Ao navegar, você aceita as condições descritas. Se não concordar, pedimos que não utilize o site.",
    ],
    sections: [
      {
        heading: "1. Objetivo",
        paragraphs: [
          "O site apresenta informações sobre os serviços de desenvolvimento de software, sistemas, automações, integrações e consultoria oferecidos pela INNOV.company e permite o envio de consultas por formulário.",
        ],
      },
      {
        heading: "2. Uso permitido",
        paragraphs: [
          "Você se compromete a utilizar o site de forma lícita e a não prejudicar seu funcionamento, interferir com outros usuários ou tentar acessar áreas restritas sem autorização.",
        ],
      },
      {
        heading: "3. Informações publicadas",
        paragraphs: [
          "O conteúdo é informativo e não constitui uma oferta vinculante. Os projetos próprios da INNOV são produtos desenvolvidos e utilizados por nós; as demonstrações internas são identificadas e utilizam dados fictícios. Não publicamos dados de clientes. Propostas comerciais são formalizadas separadamente.",
        ],
      },
      {
        heading: "4. Propriedade intelectual",
        paragraphs: [
          "A marca, os textos, o design, o código e os elementos gráficos pertencem à INNOV.company ou são utilizados com autorização. Não é permitida sua reprodução sem consentimento prévio, salvo nos casos previstos em lei.",
        ],
      },
      {
        heading: "5. Links externos",
        paragraphs: [
          "O site pode conter links para plataformas de terceiros. Não somos responsáveis pelo conteúdo, disponibilidade ou políticas de privacidade dessas plataformas.",
        ],
      },
      {
        heading: "6. Disponibilidade",
        paragraphs: [
          "Buscamos manter o site disponível e atualizado, mas não garantimos ausência de interrupções, erros ou indisponibilidade técnica.",
        ],
      },
      {
        heading: "7. Limitação de responsabilidade",
        paragraphs: [
          "Na medida permitida por lei, a INNOV.company não será responsável por danos decorrentes do uso ou da impossibilidade de uso do site. Esta limitação não afeta direitos irrenunciáveis dos consumidores.",
        ],
      },
      {
        heading: "8. Alterações",
        paragraphs: [
          "Podemos atualizar estes termos a qualquer momento. A versão vigente é a publicada nesta página, com sua data de atualização.",
        ],
      },
      {
        heading: "9. Contato e legislação aplicável",
        paragraphs: [
          "Para dúvidas sobre estes termos, entre em contato conosco. A interpretação destes termos é regida pelas leis da República Argentina.",
        ],
      },
    ],
    disclaimer:
      "Este documento tem caráter informativo e não substitui aconselhamento jurídico específico. Recomenda-se a revisão por um profissional do direito antes da publicação definitiva do site.",
  },
};
