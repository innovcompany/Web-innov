import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CareersPage } from "@/components/pages/careers-page";
import { LegalPage } from "@/components/pages/legal-page";
import { PageCta } from "@/components/pages/page-cta";
import { PageHero } from "@/components/pages/page-hero";
import { PaymentsPage } from "@/components/pages/payments-page";
import { ProjectDetail } from "@/components/pages/project-detail";
import { ServiceDetail } from "@/components/pages/service-detail";
import { ServicesOverview } from "@/components/pages/services-overview";
import { AboutPage } from "@/components/pages/about-page";
import { Contact } from "@/components/sections/contact";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { privacyLegal, termsLegal } from "@/content/legal";
import { getProyecto, getProyectos } from "@/content/proyectos";
import { getServicioBySlug, getServicios } from "@/content/servicios";
import { languageAlternates } from "@/lib/i18n";

type PortuguesePageProps = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ servicio?: string }>;
};

const staticPages: Readonly<Record<string, { title: string; description: string }>> = {
  sobre: {
    title: "Sobre nós",
    description:
      "Conheça a INNOV: engenharia de software sob medida, tecnologia atual e suporte técnico contínuo.",
  },
  servicos: {
    title: "Serviços",
    description:
      "Desenvolvimento web, sistemas, automações, integrações, suporte e consultoria tecnológica.",
  },
  projetos: {
    title: "Projetos",
    description:
      "Produtos próprios da INNOV e demonstrações internas, com dados fictícios e confidencialidade como princípio.",
  },
  metodologia: {
    title: "Metodologia",
    description:
      "Conheça as etapas de análise, planejamento, desenvolvimento, implementação e suporte da INNOV.",
  },
  "trabalhe-conosco": {
    title: "Trabalhe conosco",
    description:
      "Vagas abertas para Setter de vendas e Closer de vendas na INNOV.",
  },
  pagamentos: {
    title: "Pagamentos",
    description:
      "Enviamos o link de pagamento pelo WhatsApp. Pague à INNOV em dólares americanos ou euros.",
  },
  contato: {
    title: "Contato",
    description: "Conte-nos sobre seu projeto e como podemos ajudar.",
  },
  privacidade: {
    title: "Política de privacidade",
    description: "Como a INNOV coleta, utiliza e protege os dados enviados pelo site.",
  },
  termos: {
    title: "Termos de uso",
    description: "Termos de uso do site da INNOV.company.",
  },
};

export function generateStaticParams() {
  return [
    ...Object.keys(staticPages).map((slug) => ({ slug: [slug] })),
    ...getServicios("pt").map((service) => ({
      slug: ["servicos", service.slug],
    })),
    ...getProyectos("pt").map((project) => ({
      slug: ["projetos", project.slugPt!],
    })),
  ];
}

export async function generateMetadata({
  params,
}: PortuguesePageProps): Promise<Metadata> {
  const { slug } = await params;
  const [section, detailSlug] = slug;
  if (!section) notFound();

  if (section === "servicos" && detailSlug) {
    const service = getServicioBySlug("pt", detailSlug);
    if (!service) return { title: "Serviço não encontrado" };
    return {
      title: service.title,
      description: service.description,
      alternates: languageAlternates("pt", `/servicios/${service.id}`),
    };
  }

  if (section === "projetos" && detailSlug) {
    const project = getProyecto("pt", detailSlug);
    if (!project) return { title: "Projeto não encontrado" };
    return {
      title: project.title,
      description: project.summary,
      alternates: languageAlternates("pt", `/proyectos/${project.slug}`),
    };
  }

  const page = staticPages[section];
  if (!page) return { title: "Página não encontrada" };
  const canonicalEsPath =
    section === "sobre"
      ? "/empresa"
      : section === "servicos"
        ? "/servicios"
        : section === "projetos"
          ? "/proyectos"
          : section === "metodologia"
            ? "/metodologia"
            : section === "trabalhe-conosco"
              ? "/trabaja-con-nosotros"
              : section === "pagamentos"
                ? "/pagos"
                : section === "contato"
                  ? "/contacto"
                  : section === "privacidade"
                    ? "/privacidad"
                    : "/terminos";

  return {
    title: page.title,
    description: page.description,
    alternates: languageAlternates("pt", canonicalEsPath),
  };
}

export default async function PortugueseContentPage({
  params,
  searchParams,
}: PortuguesePageProps) {
  const { slug } = await params;
  const [section, detailSlug] = slug;
  if (!section) notFound();

  if (section === "sobre" && slug.length === 1) {
    return <AboutPage locale="pt" />;
  }

  if (section === "servicos" && !detailSlug) {
    return (
      <>
        <PageHero
          locale="pt"
          eyebrow="Capacidades"
          title="Tecnologia aplicada a problemas concretos."
          description="Estas são algumas formas de expressar nosso trabalho. O escopo e as tecnologias são definidos conforme o contexto do seu negócio."
        />
        <ServicesOverview locale="pt" />
        <PageCta
          locale="pt"
          title="Seu projeto não cabe em uma categoria?"
          description="Conte-nos o problema e proporemos o caminho técnico mais adequado."
        />
      </>
    );
  }

  if (section === "servicos" && detailSlug) {
    const service = getServicioBySlug("pt", detailSlug);
    if (!service) notFound();
    return <ServiceDetail service={service} locale="pt" />;
  }

  if (section === "projetos" && !detailSlug) {
    return (
      <>
        <PageHero
          locale="pt"
          eyebrow="Projetos"
          title="Produtos próprios e demonstrações que mostram como trabalhamos."
          description="Desenvolvemos e utilizamos nossos próprios produtos. Também exploramos ideias em demonstrações internas identificadas. Dados de clientes nunca são publicados."
        />
        <Projects locale="pt" />
        <PageCta
          locale="pt"
          title="Quer algo semelhante para sua operação?"
          description="Conte-nos o desafio e o escopo possível. Podemos explicar nossa abordagem sem expor informações de terceiros."
        />
      </>
    );
  }

  if (section === "projetos" && detailSlug) {
    const project = getProyecto("pt", detailSlug);
    if (!project) notFound();
    return <ProjectDetail proyecto={project} locale="pt" />;
  }

  if (section === "metodologia" && slug.length === 1) {
    return (
      <>
        <PageHero
          locale="pt"
          eyebrow="Metodologia"
          title="Uma necessidade empresarial se transforma em uma solução concreta."
          description="Trabalhamos em cinco etapas para reduzir incertezas, validar decisões e manter o andamento do projeto visível."
        />
        <Process locale="pt" />
        <PageCta
          locale="pt"
          title="Vamos começar entendendo o contexto."
          description="A primeira etapa é uma conversa para organizar objetivos, restrições e prioridades."
        />
      </>
    );
  }

  if (section === "trabalhe-conosco" && slug.length === 1) {
    return <CareersPage locale="pt" />;
  }

  if (section === "pagamentos" && slug.length === 1) {
    return <PaymentsPage locale="pt" />;
  }

  if (section === "contato" && slug.length === 1) {
    const params = await searchParams;
    return <Contact initialService={params.servicio} locale="pt" />;
  }

  if (section === "privacidade" && slug.length === 1) {
    return <LegalPage document={privacyLegal.pt} locale="pt" />;
  }

  if (section === "termos" && slug.length === 1) {
    return <LegalPage document={termsLegal.pt} locale="pt" />;
  }

  notFound();
}
