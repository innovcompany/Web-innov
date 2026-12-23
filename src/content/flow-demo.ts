import type { Locale } from "@/lib/i18n";

type Step = { title: string; detail: string; log: string };
type Scenario = { id: string; label: string; steps: readonly Step[] };

type FlowCopy = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  tabs: string;
  replay: string;
  running: string;
  done: string;
  note: string;
  scenarios: readonly Scenario[];
};

export const flowCopy: Readonly<Record<Locale, FlowCopy>> = {
  es: {
    eyebrow: "Demo interactiva",
    title: "Mirá cómo trabaja una",
    accent: "automatización.",
    description: "Elegí un caso y seguí el recorrido paso a paso, sin que nadie tenga que copiar y pegar.",
    tabs: "Casos de ejemplo",
    replay: "Repetir",
    running: "Ejecutando",
    done: "Completado",
    note: "Ejemplo ilustrativo. Cada flujo se diseña según tu negocio.",
    scenarios: [
      {
        id: "pedido",
        label: "Un pedido",
        steps: [
          { title: "Llega el pedido", detail: "Desde tu web o un formulario.", log: "pedido.recibido" },
          { title: "Se valida", detail: "Datos completos y stock.", log: "datos.validados" },
          { title: "Se registra", detail: "Queda en tu sistema.", log: "sistema.actualizado" },
          { title: "Se avisa", detail: "Al cliente y a tu equipo.", log: "aviso.enviado" },
        ],
      },
      {
        id: "consulta",
        label: "Una consulta",
        steps: [
          { title: "Entra la consulta", detail: "Un cliente completa el formulario.", log: "consulta.recibida" },
          { title: "Se clasifica", detail: "Según tema y prioridad.", log: "consulta.clasificada" },
          { title: "Se asigna", detail: "A la persona indicada.", log: "responsable.asignado" },
          { title: "Se sigue", detail: "Recordatorio si queda sin respuesta.", log: "seguimiento.programado" },
        ],
      },
      {
        id: "reporte",
        label: "Un reporte",
        steps: [
          { title: "Se juntan datos", detail: "De tus planillas y sistemas.", log: "fuentes.leidas" },
          { title: "Se ordenan", detail: "Un solo formato, sin duplicados.", log: "datos.unificados" },
          { title: "Se arma", detail: "Resumen claro y actualizado.", log: "reporte.generado" },
          { title: "Se entrega", detail: "En el momento que definas.", log: "reporte.enviado" },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Interactive demo",
    title: "Watch how an",
    accent: "automation works.",
    description: "Pick a case and follow it step by step, with nobody copying and pasting.",
    tabs: "Example cases",
    replay: "Replay",
    running: "Running",
    done: "Completed",
    note: "Illustrative example. Every flow is designed around your business.",
    scenarios: [
      {
        id: "pedido",
        label: "An order",
        steps: [
          { title: "Order arrives", detail: "From your website or a form.", log: "order.received" },
          { title: "It is checked", detail: "Complete data and stock.", log: "data.validated" },
          { title: "It is recorded", detail: "Saved in your system.", log: "system.updated" },
          { title: "Notices go out", detail: "To the customer and your team.", log: "notice.sent" },
        ],
      },
      {
        id: "consulta",
        label: "An inquiry",
        steps: [
          { title: "Inquiry comes in", detail: "A customer fills in the form.", log: "inquiry.received" },
          { title: "It is sorted", detail: "By topic and priority.", log: "inquiry.classified" },
          { title: "It is assigned", detail: "To the right person.", log: "owner.assigned" },
          { title: "It is followed up", detail: "Reminder if left unanswered.", log: "followup.scheduled" },
        ],
      },
      {
        id: "reporte",
        label: "A report",
        steps: [
          { title: "Data is gathered", detail: "From spreadsheets and systems.", log: "sources.read" },
          { title: "It is cleaned", detail: "One format, no duplicates.", log: "data.merged" },
          { title: "It is built", detail: "A clear, current summary.", log: "report.generated" },
          { title: "It is delivered", detail: "Whenever you decide.", log: "report.sent" },
        ],
      },
    ],
  },
  pt: {
    eyebrow: "Demo interativa",
    title: "Veja como funciona uma",
    accent: "automação.",
    description: "Escolha um caso e acompanhe o percurso passo a passo, sem ninguém copiar e colar.",
    tabs: "Casos de exemplo",
    replay: "Repetir",
    running: "Executando",
    done: "Concluído",
    note: "Exemplo ilustrativo. Cada fluxo é criado conforme o seu negócio.",
    scenarios: [
      {
        id: "pedido",
        label: "Um pedido",
        steps: [
          { title: "Chega o pedido", detail: "Pelo seu site ou formulário.", log: "pedido.recebido" },
          { title: "É validado", detail: "Dados completos e estoque.", log: "dados.validados" },
          { title: "É registrado", detail: "Fica no seu sistema.", log: "sistema.atualizado" },
          { title: "Todos são avisados", detail: "O cliente e a sua equipe.", log: "aviso.enviado" },
        ],
      },
      {
        id: "consulta",
        label: "Uma consulta",
        steps: [
          { title: "Chega a consulta", detail: "Um cliente preenche o formulário.", log: "consulta.recebida" },
          { title: "É classificada", detail: "Por assunto e prioridade.", log: "consulta.classificada" },
          { title: "É atribuída", detail: "À pessoa certa.", log: "responsavel.definido" },
          { title: "É acompanhada", detail: "Lembrete se ficar sem resposta.", log: "retorno.agendado" },
        ],
      },
      {
        id: "reporte",
        label: "Um relatório",
        steps: [
          { title: "Dados reunidos", detail: "De planilhas e sistemas.", log: "fontes.lidas" },
          { title: "São organizados", detail: "Um formato, sem duplicados.", log: "dados.unificados" },
          { title: "É montado", detail: "Resumo claro e atualizado.", log: "relatorio.gerado" },
          { title: "É entregue", detail: "Quando você definir.", log: "relatorio.enviado" },
        ],
      },
    ],
  },
};
