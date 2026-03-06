// src/pages/audits/export/exportAuditWord.js
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  WidthType,
  ShadingType,
  LevelFormat,
  PageBreak,
} from "docx";

const ZONE_LABELS = {
  lagune1: "Grand Abidjan",
  lagune2: "Lagune 2",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};
const STATUS_LABELS = {
  draft: "Brouillon",
  in_progress: "En cours",
  submitted: "Soumis",
  validated: "Validé",
};
const CRIT_LABELS = {
  excellent: "Excellent",
  normal: "Normal",
  elevated: "Modéré",
  high: "Élevé",
  critical: "Critique",
  unknown: "—",
};
const EQUIP_LABELS = {
  generator: "Groupe électrogène",
  rectifier: "Redresseur",
  solar: "Solaire",
  battery: "Batteries",
  fuelTank: "Tank carburant",
  earthing: "Mise à la terre",
  compteurCIE: "Compteur CIE",
};
const COMMENT_LABELS = {
  general: "Observations générales",
  generator: "Groupe électrogène",
  rectifier: "Redresseur",
  battery: "Batteries",
  solar: "Solaire",
  earthing: "Mise à la terre",
  fuelTank: "Tank carburant",
  access: "Accès site",
  urgent: "Signalement urgent",
};

function fmtDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
function fmtFull(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Styles de bordure standard
const BORDER = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };
const BORDER_NONE = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const BORDERS_NONE = {
  top: BORDER_NONE,
  bottom: BORDER_NONE,
  left: BORDER_NONE,
  right: BORDER_NONE,
};

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 28,
        font: "Arial",
        color: "1F2937",
      }),
    ],
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: "E63329", space: 4 },
    },
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [
      new TextRun({
        text,
        bold: true,
        size: 24,
        font: "Arial",
        color: "374151",
      }),
    ],
  });
}
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 80 },
    children: [
      new TextRun({
        text: text || "—",
        size: 20,
        font: "Arial",
        color: "4B5563",
        ...opts,
      }),
    ],
  });
}
function spacer() {
  return new Paragraph({ spacing: { after: 160 }, children: [] });
}
function infoTable(rows, colWidths = [3600, 5760]) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: colWidths,
    borders: BORDERS_NONE,
    rows: rows.map(
      ([label, value]) =>
        new TableRow({
          children: [
            new TableCell({
              borders: BORDERS_NONE,
              width: { size: colWidths[0], type: WidthType.DXA },
              margins: { top: 60, bottom: 60, left: 0, right: 120 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: label,
                      size: 18,
                      font: "Arial",
                      color: "9CA3AF",
                      bold: true,
                    }),
                  ],
                }),
              ],
            }),
            new TableCell({
              borders: BORDERS_NONE,
              width: { size: colWidths[1], type: WidthType.DXA },
              margins: { top: 60, bottom: 60, left: 0, right: 0 },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: String(value || "—"),
                      size: 18,
                      font: "Arial",
                      color: "1F2937",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
    ),
  });
}
function sectionBox(label, text, isUrgent = false) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders: BORDERS,
            width: { size: 9360, type: WidthType.DXA },
            shading: {
              fill: isUrgent ? "FEF2F2" : "F9FAFB",
              type: ShadingType.CLEAR,
            },
            margins: { top: 100, bottom: 100, left: 160, right: 160 },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: label + (isUrgent ? " ⚠ URGENT" : ""),
                    size: 18,
                    font: "Arial",
                    bold: true,
                    color: isUrgent ? "DC2626" : "6B7280",
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 80 },
                children: [
                  new TextRun({
                    text: text || "—",
                    size: 20,
                    font: "Arial",
                    color: "374151",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function bulletItem(text, color = "E63329") {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 80 },
    children: [new TextRun({ text, size: 20, font: "Arial", color: "374151" })],
  });
}

export async function exportAuditWord(audit) {
  const sc = audit.globalScore;
  const site = audit.site || {};
  const tech = audit.technician || {};

  const children = [];

  // ══════════════════════════════════════
  // PAGE DE GARDE
  // ══════════════════════════════════════
  children.push(
    new Paragraph({ spacing: { after: 480 }, children: [] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: "RAPPORT D'AUDIT TECHNIQUE",
          size: 40,
          bold: true,
          font: "Arial",
          color: "E63329",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: site.name || "—",
          size: 32,
          bold: true,
          font: "Arial",
          color: "1F2937",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 480 },
      children: [
        new TextRun({
          text: `Code : ${site.code || "—"} · ${ZONE_LABELS[site.zone] || site.zone || "—"}`,
          size: 22,
          font: "Arial",
          color: "6B7280",
        }),
      ],
    }),
    new Paragraph({ spacing: { after: 80 }, children: [] }),
  );

  // Infos page de garde
  children.push(
    infoTable([
      ["Date de visite", fmtDate(audit.visitDate)],
      ["Technicien", `${tech.name || "—"} (${tech.techCode || "—"})`],
      ["Statut", STATUS_LABELS[audit.status] || audit.status || "—"],
      ["Score global", sc != null ? `${sc}/100` : "Non calculé"],
      ["Criticité", CRIT_LABELS[audit.criticalityLevel] || "—"],
      ["Date export", fmtDate(new Date())],
    ]),
    spacer(),
    new Paragraph({
      children: [new PageBreak()],
    }),
  );

  // ══════════════════════════════════════
  // 1. INFORMATIONS SITE
  // ══════════════════════════════════════
  children.push(
    h1("1. Informations du site"),
    infoTable([
      ["Nom", site.name],
      ["Code", site.code],
      ["Ville", site.city],
      ["Zone", ZONE_LABELS[site.zone] || site.zone],
      ["Priorité", site.priority],
      ["Configuration", site.configuration],
      ["Type", site.siteType],
      ["Clients", (site.clients || []).join(", ")],
      ["Typology", site.typology?.replace(/_/g, " ")],
    ]),
    spacer(),
    h2("Technicien"),
    infoTable([
      ["Nom", tech.name],
      ["Code", tech.techCode],
      ["Email", tech.email],
      ["Téléphone", tech.phone],
      ["Zone", tech.zone],
    ]),
    spacer(),
  );

  // ══════════════════════════════════════
  // 2. CHRONOLOGIE
  // ══════════════════════════════════════
  children.push(
    h1("2. Chronologie"),
    infoTable([
      ["Date de visite", fmtFull(audit.visitDate)],
      ["Créé le", fmtFull(audit.createdAt)],
      ["Dernière MAJ", fmtFull(audit.updatedAt)],
      ["Soumis le", fmtFull(audit.submittedAt)],
      ["Validé le", fmtFull(audit.validatedAt)],
      ["Validé par", audit.validatedBy?.name || "—"],
    ]),
    spacer(),
  );

  // ══════════════════════════════════════
  // 3. ÉQUIPEMENTS
  // ══════════════════════════════════════
  children.push(h1("3. État des équipements"));

  for (const [key, label] of Object.entries(EQUIP_LABELS)) {
    const eq = audit[key];
    children.push(h2(label));
    if (!eq) {
      children.push(p("Non renseigné", { italic: true, color: "9CA3AF" }));
    } else {
      const rows = [
        ["Statut", eq.isOperational === false ? "Défaillant" : "Opérationnel"],
        ["Marque", eq.brand],
        ["Modèle", eq.model],
        ["N° série", eq.serialNumber],
        ["État", eq.condition],
      ].filter(([, v]) => v != null && v !== "");
      if (eq.measuredVoltage != null)
        rows.push(["Tension mesurée", `${eq.measuredVoltage} V`]);
      if (eq.measuredCurrent != null)
        rows.push(["Courant mesuré", `${eq.measuredCurrent} A`]);
      if (eq.capacityAh != null) rows.push(["Capacité", `${eq.capacityAh} Ah`]);
      if (eq.numberOfStrings != null)
        rows.push(["Strings", String(eq.numberOfStrings)]);
      if (eq.totalElements != null)
        rows.push(["Total éléments", String(eq.totalElements)]);
      if (eq.modulesTotal != null)
        rows.push(["Modules total", String(eq.modulesTotal)]);
      if (eq.modulesOk != null) rows.push(["Modules OK", String(eq.modulesOk)]);
      if (eq.hasAnomaly) rows.push(["Anomalie", "Oui ⚠"]);
      if (eq.hasAlarmActive) rows.push(["Alarme active", "Oui 🔔"]);
      children.push(infoTable(rows));
    }
    children.push(spacer());
  }

  // ══════════════════════════════════════
  // 4. COMMENTAIRES
  // ══════════════════════════════════════
  const hasComments = Object.values(audit.comments || {}).some(Boolean);
  if (hasComments) {
    children.push(h1("4. Commentaires du technicien"));
    for (const [key, label] of Object.entries(COMMENT_LABELS)) {
      const txt = audit.comments?.[key];
      if (!txt) continue;
      children.push(sectionBox(label, txt, key === "urgent"), spacer());
    }
  }

  // ══════════════════════════════════════
  // 5. ANALYSE IA
  // ══════════════════════════════════════
  const hasIA =
    audit.iaAnalysis?.summary ||
    (audit.iaAnalysis?.issues || []).length > 0 ||
    (audit.iaAnalysis?.recommendations || []).length > 0 ||
    audit.iaReport;
  if (hasIA) {
    children.push(h1("5. Analyse IA"));

    if (audit.iaAnalysis?.summary) {
      children.push(h2("Résumé"), p(audit.iaAnalysis.summary), spacer());
    }

    if ((audit.iaAnalysis?.issues || []).length > 0) {
      children.push(
        h2(`Problèmes détectés (${audit.iaAnalysis.issues.length})`),
      );
      audit.iaAnalysis.issues.forEach((issue) =>
        children.push(bulletItem(issue)),
      );
      children.push(spacer());
    }

    if ((audit.iaAnalysis?.recommendations || []).length > 0) {
      children.push(
        h2(`Recommandations (${audit.iaAnalysis.recommendations.length})`),
      );
      audit.iaAnalysis.recommendations.forEach((rec) =>
        children.push(bulletItem(rec, "16A34A")),
      );
      children.push(spacer());
    }

    if (audit.iaReport) {
      children.push(
        h2("Rapport complet"),
        new Paragraph({
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: audit.iaReport,
              size: 18,
              font: "Courier New",
              color: "374151",
            }),
          ],
        }),
        spacer(),
      );
    }
  }

  // ══════════════════════════════════════
  // BUILD DOCUMENT
  // ══════════════════════════════════════
  const doc = new Document({
    numbering: {
      config: [
        {
          reference: "bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "•",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 720, hanging: 360 } } },
            },
          ],
        },
      ],
    },
    styles: {
      default: { document: { run: { font: "Arial", size: 20 } } },
      paragraphStyles: [
        {
          id: "Heading1",
          name: "Heading 1",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { size: 28, bold: true, font: "Arial", color: "1F2937" },
          paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 0 },
        },
        {
          id: "Heading2",
          name: "Heading 2",
          basedOn: "Normal",
          next: "Normal",
          quickFormat: true,
          run: { size: 22, bold: true, font: "Arial", color: "374151" },
          paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 },
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children,
      },
    ],
  });

  // Téléchargement dans le navigateur
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `Audit_${audit.site?.code || "rapport"}_${new Date().toISOString().slice(0, 10)}.docx`;
  anchor.click();
  URL.revokeObjectURL(url);
}
