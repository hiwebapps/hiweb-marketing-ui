import {
  BOOKING_TIMEZONE,
  buildBookingEndIso,
  buildBookingStartIso,
  formatScheduleSummary,
  formatTime12h,
  getServiceLabel,
  SLOT_INTERVAL_MINUTES,
  splitPersonName,
} from "../calendar/calendar-rules";
import type { BookingRecord } from "../calendar/types";
import type { QuizLeadInput, QuizScoreResult } from "../quiz/types";
import { LP_SERVICES } from "../../../data/lp/catalog";
import type { ContactLead } from "../contact/validators";
import type { OpenAiSignals } from "../openai-signals";
import { classifyLeadSource, type LeadSource } from "../shared/lead-source";

const SERVICE_NAMES = new Map(LP_SERVICES.map((item) => [item.slug, item.name]));

/**
 * Checkbox values for `servicios_interes_hiweb`. A value that is not an option
 * fails the whole HubSpot upsert, so slugs without an option stay out of this map
 * and still go to the text properties as their display name.
 */
const SERVICE_CHECKBOX: Record<string, readonly string[]> = {
  seo: ["seo", "geo_aeo"],
  "google-ads": ["google_ads"],
  "meta-ads": ["meta_ads"],
  "chatgpt-ads": ["openai_ads_chatgpt_ads"],
  social: ["redes_sociales"],
  web: ["sitio_web_landing_page"],
  branding: ["branding_diseno"],
  crm: ["crm_y_automatizacion"],
};

function serviceName(slug: string): string {
  return SERVICE_NAMES.get(slug) ?? slug;
}

function checkboxServices(slugs: string[]): string {
  const values = new Set<string>();
  for (const slug of slugs) {
    for (const value of SERVICE_CHECKBOX[slug] ?? []) values.add(value);
  }
  return [...values].join(";");
}

function budgetAmount(budget: string): string | undefined {
  const digits = budget.replace(/\D/g, "");
  return digits ? String(Number(digits)) : undefined;
}

/** Internal values of the dropdown `fuente_ads_hiweb`. A label that is not an option fails the upsert. */
const ADS_SOURCE_VALUES: Record<string, string> = {
  "OpenAI Ads": "openai_ads",
  "Meta Ads": "meta_ads",
  "Google Ads": "google_ads",
  "Orgánico (buscador)": "organico_seo",
  Directo: "directo",
};

function adsSourceValue(label: string): string {
  const known = ADS_SOURCE_VALUES[label];
  if (known) return known;
  if (label.startsWith("Referido")) return "referido";
  return "otro";
}

/** Visitor text in Slack mrkdwn: escaped so "<!channel>" or "<url|label>" stay plain text. */
function slack(value: string | undefined | null): string {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function buildContactN8nPayload(input: { leadId: string; lead: ContactLead; openai?: OpenAiSignals }) {
  const { lead } = input;
  const name = [lead.firstName, lead.lastName].filter(Boolean).join(" ");
  const source = classifyLeadSource(lead.utm);
  const serviceLabels = lead.services.map(serviceName);
  const servicesText = serviceLabels.join(", ");
  const network = lead.landing === "Hiweb Network";
  const slackText = [
    network ? "✦ *Nuevo registro de Hiweb Network*" : "✉️ *Nuevo mensaje de contacto*",
    `• Origen: ${slack(source.label)}`,
    `• Nombre: ${slack(name)}`,
    `• Email: ${slack(lead.email)}`,
    lead.phone ? `• Celular: ${slack(lead.phone)}` : null,
    lead.website ? `• Sitio web: ${slack(lead.website)}` : null,
    lead.instagram ? `• Instagram: @${slack(lead.instagram)}` : null,
    lead.company ? `• Empresa: ${slack(lead.company)}` : null,
    servicesText ? `• Servicios: ${slack(servicesText)}` : null,
    lead.budget ? `• Presupuesto: ${slack(lead.budget)}` : null,
    lead.country || lead.city
      ? `• Ubicación: ${slack([lead.city, lead.country].filter(Boolean).join(', '))}`
      : null,
    lead.companySize ? `• Tamaño: ${slack(lead.companySize)}` : null,
    lead.landing ? `• Landing: ${slack(lead.landing)}` : null,
    lead.utm && Object.keys(lead.utm).length
      ? `• UTMs: ${slack(Object.entries(lead.utm).map(([key, value]) => `${key}=${value}`).join(', '))}`
      : null,
    lead.project ? `• Proyecto: ${slack(lead.project)}` : null,
    `• Idioma: ${lead.locale}`,
  ]
    .filter(Boolean)
    .join("\n");

  const properties: Record<string, string> = {
    firstname: lead.firstName,
    lastname: lead.lastName ?? "",
    lead_source: lead.landing?.startsWith("Hiweb Network") ? lead.landing : "Formulario de contacto",
  };
  if (lead.phone) properties.phone = lead.phone;
  if (lead.website) properties.website = lead.website;
  if (lead.company) properties.company = lead.company;
  properties.fuente_ads_hiweb = adsSourceValue(source.label);
  const serviceDetail = [
    servicesText,
    lead.companySize ? `Tamaño: ${lead.companySize}` : "",
    lead.landing ? `Landing: ${lead.landing}` : "",
    lead.budget ? `Presupuesto: ${lead.budget}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  if (serviceDetail) properties.hiweb_service = serviceDetail;
  if (servicesText) {
    const checks = checkboxServices(lead.services);
    if (checks) properties.servicios_interes_hiweb = checks;
  }
  if (lead.budget) {
    const amount = budgetAmount(lead.budget);
    if (amount) properties.presupuesto_ads_mensual_hiweb = amount;
  }

  const note = [
    name && `Nombre: ${name}`,
    `Email: ${lead.email}`,
    lead.phone && `Celular: ${lead.phone}`,
    lead.website && `Sitio web: ${lead.website}`,
    lead.instagram && `Instagram: @${lead.instagram}`,
    lead.company && `Empresa: ${lead.company}`,
    servicesText && `Servicios: ${servicesText}`,
    lead.companySize && `Tamaño: ${lead.companySize}`,
    lead.landing && `Landing: ${lead.landing}`,
    lead.budget && `Presupuesto: ${lead.budget}`,
    lead.project && `Proyecto: ${lead.project}`,
    source.label && `Origen: ${source.label}`,
  ]
    .filter(Boolean)
    .join("\n");

  return {
    event: "contact.submitted",
    leadId: input.leadId,
    lead,
    source,
    slackText,
    hubspot: {
      properties,
      note,
    },
    submittedAt: new Date().toISOString(),
    ...(lead.creator ? { creator: lead.creator } : {}),
    ...(input.openai ? { openai: input.openai } : {}),
  };
}

export function buildQuizN8nPayload(input: {
  leadId: string;
  lead: QuizLeadInput;
  result: QuizScoreResult;
}) {
  return {
    event: "quiz.submitted",
    leadId: input.leadId,
    lead: input.lead,
    score: {
      total: input.result.scoreTotal,
      max: input.result.scoreMax,
      percentage: input.result.scorePercentage,
      level: input.result.resultLevel,
      levelLabel: input.result.resultLevelLabel,
    },
    categoryScores: input.result.categoryScores,
    recommendedServices: input.result.recommendedServices,
    submittedAt: new Date().toISOString(),
  };
}

function buildCalendarSlackText(
  event: "calendar.booked" | "calendar.cancelled",
  booking: BookingRecord,
  scheduleLabel: string,
  serviceLabel: string,
  source: LeadSource,
): string {
  if (event === "calendar.cancelled") {
    return [
      "❌ *Cita cancelada*",
      `• Servicio: ${serviceLabel}`,
      `• Horario: ${scheduleLabel}`,
      `• Nombre: ${slack(booking.name)}`,
      `• Email: ${slack(booking.email)}`,
      `• ID: ${booking.id}`,
    ].join("\n");
  }

  const lines = [
    "📅 *Nueva cita agendada*",
    `• Origen: ${slack(source.label)}`,
    `• Servicio: ${serviceLabel}`,
    `• Horario: ${scheduleLabel}`,
    `• Nombre: ${slack(booking.name)}`,
    `• Email: ${slack(booking.email)}`,
  ];

  if (booking.company) {
    lines.push(`• Empresa: ${slack(booking.company)}`);
  }
  if (booking.phone) {
    lines.push(`• Teléfono: ${slack(booking.phone)}`);
  }
  if (booking.website) {
    lines.push(`• Sitio web: ${slack(booking.website)}`);
  }
  if (booking.utm && Object.keys(booking.utm).length) {
    lines.push(`• UTMs: ${slack(Object.entries(booking.utm).map(([key, value]) => `${key}=${value}`).join(", "))}`);
  }

  lines.push(`• ID: ${booking.id}`);
  return lines.join("\n");
}

function buildCalendarEventDescription(booking: BookingRecord): string {
  const lines = [`Cliente: ${booking.name}`, `Email: ${booking.email}`];
  if (booking.company) {
    lines.push(`Empresa: ${booking.company}`);
  }
  if (booking.phone) {
    lines.push(`Teléfono: ${booking.phone}`);
  }
  if (booking.website) {
    lines.push(`Sitio web: ${booking.website}`);
  }
  // El Worker y n8n localizan el evento buscando este id en el texto del evento
  // (events.list?q=...). Va al final, como referencia discreta.
  lines.push("", `Ref. ${booking.id}`);
  return lines.join("\n");
}

export function buildCalendarN8nPayload(input: {
  event: "calendar.booked" | "calendar.cancelled";
  booking: BookingRecord;
  openai?: OpenAiSignals;
}) {
  const { booking, event } = input;
  const serviceLabel = getServiceLabel(booking.service);
  const scheduleLabel = formatScheduleSummary(
    booking.selectedDate,
    booking.selectedTime,
  );
  const source = classifyLeadSource(booking.utm);

  const payload: {
    event: typeof event;
    bookingId: string;
    booking: BookingRecord;
    source: LeadSource;
    adsSource: string;
    summary: {
      source: string;
      service: string;
      serviceLabel: string;
      scheduleLabel: string;
      date: string;
      time: string;
      timeLabel: string;
      timezone: string;
      name: string;
      email: string;
      company: string | null;
      phone: string | null;
      website: string | null;
    };
    slack: {
      channel: string;
      text: string;
    };
    calendar?: {
      title: string;
      description: string;
      start: string;
      end: string;
      timeZone: string;
      attendeeEmail: string;
      durationMinutes: number;
    };
    hubspot?: {
      contact: {
        email: string;
        firstName: string;
        lastName: string;
        phone?: string;
        company?: string;
        website?: string;
      };
      meeting: {
        title: string;
        body: string;
        start: string;
        end: string;
        startTimeMs: number;
        endTimeMs: number;
      };
      properties: {
        leadSource: string;
        bookingId: string;
        serviceLabel: string;
        scheduleLabel: string;
      };
    };
    submittedAt: string;
    openai?: OpenAiSignals;
  } = {
    event,
    bookingId: booking.id,
    booking,
    source,
    adsSource: adsSourceValue(source.label),
    summary: {
      source: source.label,
      service: booking.service,
      serviceLabel,
      scheduleLabel,
      date: booking.selectedDate,
      time: booking.selectedTime,
      timeLabel: formatTime12h(booking.selectedTime),
      timezone: BOOKING_TIMEZONE,
      name: booking.name,
      email: booking.email,
      company: booking.company ?? null,
      phone: booking.phone ?? null,
      website: booking.website ?? null,
    },
    slack: {
      channel: "leads-landing-page",
      text: buildCalendarSlackText(
        event,
        booking,
        scheduleLabel,
        serviceLabel,
        source,
      ),
    },
    submittedAt: new Date().toISOString(),
    ...(input.openai ? { openai: input.openai } : {}),
  };

  const calendarTitle = `${serviceLabel} — ${booking.name}`;
  const calendarDescription = buildCalendarEventDescription(booking);
  const startIso = buildBookingStartIso(
    booking.selectedDate,
    booking.selectedTime,
  );
  const endIso = buildBookingEndIso(
    booking.selectedDate,
    booking.selectedTime,
  );

  payload.calendar = {
    title: calendarTitle,
    description: calendarDescription,
    start: startIso,
    end: endIso,
    timeZone: BOOKING_TIMEZONE,
    attendeeEmail: booking.email,
    durationMinutes: SLOT_INTERVAL_MINUTES,
  };

  if (event === "calendar.booked") {
    const { firstName, lastName } = splitPersonName(booking.name);

    payload.hubspot = {
      contact: {
        email: booking.email,
        firstName,
        lastName,
        ...(booking.phone ? { phone: booking.phone } : {}),
        ...(booking.company ? { company: booking.company } : {}),
        ...(booking.website ? { website: booking.website } : {}),
      },
      meeting: {
        title: calendarTitle,
        body: calendarDescription,
        start: startIso,
        end: endIso,
        startTimeMs: Date.parse(startIso),
        endTimeMs: Date.parse(endIso),
      },
      properties: {
        leadSource: "Calendario Hiweb",
        bookingId: booking.id,
        serviceLabel,
        scheduleLabel,
      },
    };
  }

  return payload;
}
