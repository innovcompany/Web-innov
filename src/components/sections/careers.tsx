import { ArrowUpRight, FileText, MessageSquareText, Users } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { localeHref, type Locale } from "@/lib/i18n";

const copy = {
  es: {
    eyebrow: "Talento",
    titleLead: "Trabajá con ",
    titleAccent: "nosotros.",
    description:
      "Si te interesa formar parte de un equipo que trabaja con criterio, aprendizaje continuo y proyectos reales, contanos quién sos. Todos los puestos requieren inglés profesional.",
    cards: [
      {
        icon: Users,
        title: "Un equipo cercano",
        text: "Trabajamos con comunicación directa, responsabilidad compartida y decisiones claras.",
      },
      {
        icon: FileText,
        title: "Postulación simple",
        text: "Seleccioná tu currículum y compartí el área en la que te gustaría participar.",
      },
      {
        icon: MessageSquareText,
        title: "Preguntas específicas",
        text: "Podés consultar sobre perfiles, modalidades, procesos o cualquier duda del equipo.",
      },
    ],
    note: "Prepará tu currículum y contanos qué te gustaría hacer. Desde la página de postulación podés dejar tu pregunta específica.",
    cta: "Ir a la postulación",
  },
  en: {
    eyebrow: "Talent",
    titleLead: "Work ",
    titleAccent: "with us.",
    description:
      "If you want to be part of a team that works with judgement, continuous learning and real projects, tell us who you are. All roles require professional English.",
    cards: [
      {
        icon: Users,
        title: "A close team",
        text: "We work with direct communication, shared responsibility and clear decisions.",
      },
      {
        icon: FileText,
        title: "Simple application",
        text: "Select your CV and share the area you would like to be part of.",
      },
      {
        icon: MessageSquareText,
        title: "Specific questions",
        text: "You can ask about roles, working modes, processes or any question for the team.",
      },
    ],
    note: "Prepare your CV and tell us what you would like to do. On the application page you can leave your specific question.",
    cta: "Go to application",
  },
  pt: {
    eyebrow: "Talentos",
    titleLead: "Trabalhe ",
    titleAccent: "conosco.",
    description:
      "No momento, recebemos candidaturas apenas para Setter de vendas e Closer de vendas. Inglês profissional é obrigatório para ambas as vagas.",
    cards: [
      {
        icon: Users,
        title: "Uma equipe próxima",
        text: "Trabalhamos com comunicação direta, responsabilidade compartilhada e decisões claras.",
      },
      {
        icon: FileText,
        title: "Candidatura simples",
        text: "Envie seu currículo e escolha uma das duas vagas abertas.",
      },
      {
        icon: MessageSquareText,
        title: "Dúvidas específicas",
        text: "Você pode perguntar sobre os perfis, a modalidade, o processo ou a equipe.",
      },
    ],
    note: "Prepare seu currículo e conte-nos qual das duas vagas combina com seu perfil. Você também pode deixar uma pergunta na página de candidatura.",
    cta: "Ver vagas",
  },
} as const;

type CareersProps = {
  locale?: Locale;
};

export function Careers({ locale = "es" }: CareersProps) {
  const t = copy[locale];

  return (
    <section
      id="trabaja-con-nosotros"
      className="relative overflow-hidden border-t border-line py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-brand-yellow)_9%,transparent),transparent_65%)] blur-3xl"
      />

      <div className="shell relative">
        <Reveal>
          <SectionHeading
            eyebrow={t.eyebrow}
            title={
              <>
                {t.titleLead}
                <span className="text-gradient">{t.titleAccent}</span>
              </>
            }
            description={t.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.cards.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 80}>
                <article className="h-full rounded-2xl border border-line bg-white/[0.025] p-6">
                  <Icon className="h-5 w-5 text-brand-yellow" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-line bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t.note}
            </p>
            <ButtonLink
              href={localeHref(locale, "/trabaja-con-nosotros")}
              className="shrink-0"
            >
              {t.cta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
