import { Download, FileText, Calendar, Filter } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// ─── Palette ─────────────────────────────────────
// Moon   #F7F2EB  warm cream — page bg, row stripes
// China  #7096D1  periwinkle — buttons, badges, links
// dk     #5578B8  hover state
// lt     #EEF2FB  badge bg, hover row
// ink    #2C2C3A  headings
// slate  #7B7B91  muted text
// border #DDD8D0  card/input borders
// ─────────────────────────────────────────────────

export function ReportsTab() {
  // ── PDF colour helpers (jsPDF uses 0-255 RGB) ──────────────────────────
  // China  #7096D1 → 112, 150, 209
  // Moon   #F7F2EB → 247, 242, 235
  // Ink    #2C2C3A →  44,  44,  58
  // Slate  #7B7B91 → 123, 123, 145
  // Border #DDD8D0 → 221, 216, 208
  // EEF2FB (china-lt) → 238, 242, 251
  // White  #FFFFFF → 255, 255, 255

  const buildPDF = (
    doc: jsPDF,
    reportTitle: string,
    reportType: string,
    sectionTitle: string,
    tableHead: string[][],
    tableBody: string[][],
    summaryLines?: string[]
  ) => {
    const pageW = doc.internal.pageSize.width;
    const pageH = doc.internal.pageSize.height;
    const margin = 14;

    // ── Header bar ──────────────────────────────────────────────────────
    doc.setFillColor(112, 150, 209); // China
    doc.rect(0, 0, pageW, 38, "F");

    // PRISM wordmark
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text("PRISM", margin, 18);

    // Tagline next to wordmark
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(238, 242, 251); // china-lt
    doc.text("Industrial Intelligence Platform", margin + 39, 18);

    // Plant info right-aligned
    doc.setFontSize(8);
    doc.setTextColor(238, 242, 251);
    doc.text("Kerry Group · Cikarang Plant", pageW - margin, 15, { align: "right" });
    doc.text(`Generated: ${new Date().toLocaleString("id-ID")}`, pageW - margin, 22, { align: "right" });

    // Report type badge (pill)
    const badgeX = pageW - margin - 48;
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(badgeX, 26, 48, 8, 2, 2, "F");
    doc.setFontSize(7);
    doc.setTextColor(112, 150, 209);
    doc.setFont("helvetica", "bold");
    doc.text(reportType.toUpperCase(), badgeX + 24, 31.5, { align: "center" });

    // ── Report title block ───────────────────────────────────────────────
    doc.setFillColor(247, 242, 235); // Moon
    doc.rect(0, 38, pageW, 28, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.setTextColor(44, 44, 58); // Ink
    doc.text(reportTitle, margin, 53);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(123, 123, 145); // Slate
    doc.text(`Report Type: ${reportType}`, margin, 62);

    // Thin separator line
    doc.setDrawColor(221, 216, 208); // border
    doc.setLineWidth(0.4);
    doc.line(margin, 67, pageW - margin, 67);

    // ── Section title ────────────────────────────────────────────────────
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(44, 44, 58);
    doc.text(sectionTitle, margin, 77);

    // ── Table ─────────────────────────────────────────────────────────────
    autoTable(doc, {
      startY: 81,
      head: [tableHead[0]],
      body: tableBody,
      margin: { left: margin, right: margin },
      styles: {
        font: "helvetica",
        fontSize: 9,
        cellPadding: { top: 5, bottom: 5, left: 6, right: 6 },
        textColor: [44, 44, 58],
        lineColor: [221, 216, 208],
        lineWidth: 0.3,
      },
      headStyles: {
        fillColor: [112, 150, 209],   // China
        textColor: [255, 255, 255],
        fontStyle: "bold",
        fontSize: 9,
        halign: "left",
      },
      alternateRowStyles: {
        fillColor: [247, 242, 235],   // Moon
      },
      bodyStyles: {
        fillColor: [255, 255, 255],
      },
      columnStyles: {
        0: { fontStyle: "bold" },
      },
      tableLineColor: [221, 216, 208],
      tableLineWidth: 0.3,
    });

    // ── Summary block ────────────────────────────────────────────────────
    if (summaryLines && summaryLines.length > 0) {
      const tableEndY = (doc as any).lastAutoTable.finalY;
      const boxY = tableEndY + 6;
      const boxH = summaryLines.length * 8 + 14;

      doc.setFillColor(238, 242, 251); // china-lt
      doc.roundedRect(margin, boxY, pageW - margin * 2, boxH, 3, 3, "F");
      doc.setDrawColor(112, 150, 209);
      doc.setLineWidth(0.4);
      doc.roundedRect(margin, boxY, pageW - margin * 2, boxH, 3, 3, "S");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(112, 150, 209);
      doc.text("Summary", margin + 6, boxY + 9);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(44, 44, 58);
      summaryLines.forEach((line, i) => {
        doc.text(line, margin + 6, boxY + 17 + i * 8);
      });
    }

    // ── Footer ───────────────────────────────────────────────────────────
    const totalPages = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFillColor(247, 242, 235); // Moon
      doc.rect(0, pageH - 14, pageW, 14, "F");
      doc.setDrawColor(221, 216, 208);
      doc.setLineWidth(0.3);
      doc.line(0, pageH - 14, pageW, pageH - 14);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(123, 123, 145);
      doc.text("PRISM Dashboard — Confidential", margin, pageH - 5.5);
      doc.text(`Page ${i} of ${totalPages}`, pageW - margin, pageH - 5.5, { align: "right" });
    }
  };

  const generatePDF = (reportTitle: string, reportType: string) => {
    const doc = new jsPDF();

    if (reportType === "Performance") {
      buildPDF(
        doc, reportTitle, reportType,
        "Overall Equipment Effectiveness (OEE) Summary",
        [["Machine", "OEE (%)", "Availability", "Performance", "Quality"]],
        [
          ["Centrifugal Pump P-101", "94", "97.2%", "98.1%", "98.8%"],
          ["High-Speed Mixer M-202", "78", "89.5%", "91.2%", "95.6%"],
          ["Spray Dryer SD-301",     "65", "85.3%", "82.7%", "92.1%"],
          ["Air Compressor C-401",   "96", "98.1%", "99.0%", "98.9%"],
        ],
        ["Overall OEE: 83.2%", "Improvement vs last month: +5.2%", "Target: 85% (On track)"]
      );
    } else if (reportType === "Maintenance") {
      buildPDF(
        doc, reportTitle, reportType,
        "Maintenance Activity Log — April 2026",
        [["Date", "Machine", "Type", "Duration", "Status"]],
        [
          ["2026-04-01", "Spray Dryer SD-301",  "Preventive", "4.5 hrs",   "Completed"],
          ["2026-04-08", "Mixer M-202",           "Inspection", "1.2 hrs",   "Completed"],
          ["2026-04-15", "Pump P-101",            "Preventive", "2.0 hrs",   "Completed"],
          ["2026-04-20", "Compressor C-401",      "Preventive", "1.8 hrs",   "Completed"],
          ["2026-04-28", "Dryer SD-301",          "Corrective", "Scheduled", "Pending"],
        ]
      );
    } else if (reportType === "Alerts") {
      buildPDF(
        doc, reportTitle, reportType,
        "Alert & Incident Summary — April 2026",
        [["Date", "Machine", "Severity", "Issue", "Status"]],
        [
          ["2026-04-28", "Spray Dryer SD-301", "High",   "Bearing wear detected",  "Active"],
          ["2026-04-28", "Mixer M-202",         "Medium", "Temperature trending up", "Active"],
          ["2026-04-27", "Pump P-101",          "Low",    "Minor vibration spike",   "Resolved"],
          ["2026-04-25", "Compressor C-401",    "Low",    "Oil level check",         "Resolved"],
        ],
        ["Total Alerts: 4", "High Priority: 1", "Medium Priority: 1", "Resolved: 2"]
      );
    } else if (reportType === "AI/ML") {
      buildPDF(
        doc, reportTitle, reportType,
        "AI Model Performance Metrics",
        [["Model", "Accuracy", "Precision", "Recall", "F1-Score"]],
        [
          ["Isolation Forest", "94.2%", "92.8%", "95.1%", "93.9%"],
          ["LSTM Predictor",   "91.7%", "90.3%", "93.2%", "91.7%"],
          ["XGBoost + SHAP",   "88.9%", "87.5%", "90.4%", "88.9%"],
        ],
        ["Average Accuracy: 91.6%", "Prediction Horizon: 30 days", "False Positive Rate: 6.2%"]
      );
    } else if (reportType === "Financial") {
      buildPDF(
        doc, reportTitle, reportType,
        "Cost Savings Analysis — YTD 2026",
        [["Category", "Reactive Cost", "Predictive Cost", "Savings"]],
        [
          ["Unplanned Downtime", "$1,850,000", "$620,000", "$1,230,000"],
          ["Emergency Repairs",  "$980,000",   "$220,000", "$760,000"],
          ["Spare Parts",        "$450,000",   "$280,000", "$170,000"],
          ["Labor Overtime",     "$320,000",   "$180,000", "$140,000"],
        ],
        ["Total Savings: $2,300,000", "ROI: 340%", "Payback Period: 8.5 months"]
      );
    } else if (reportType === "Assets") {
      buildPDF(
        doc, reportTitle, reportType,
        "Asset Health Dashboard",
        [["Asset", "Status", "RUL (days)", "Vibration", "Temp (°C)"]],
        [
          ["Pump P-101",       "Healthy",  "87", "3.2 mm/s", "68"],
          ["Mixer M-202",      "Warning",  "42", "7.8 mm/s", "78"],
          ["Dryer SD-301",     "Critical", "12", "9.4 mm/s", "86"],
          ["Compressor C-401", "Healthy",  "91", "2.9 mm/s", "65"],
        ],
        ["Healthy Assets: 2 (50%)", "Warning Status: 1 (25%)", "Critical Status: 1 (25%)"]
      );
    }

    doc.save(`${reportTitle.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`);
  };
  const generateExcel = (reportTitle: string, reportType: string) => {
    let csv = "";
    csv += "PRISM Dashboard Report\nKerry Group Cikarang Plant\n";
    csv += `Report: ${reportTitle}\nType: ${reportType}\nGenerated: ${new Date().toLocaleString("id-ID")}\n\n`;

    if (reportType === "Maintenance") {
      csv += "Maintenance Activity Log - April 2026\n\n";
      csv += "Date,Machine,Type,Duration,Status,Technician,Notes\n";
      csv += "2026-04-01,Spray Dryer SD-301,Preventive,4.5 hrs,Completed,John Smith,Replaced bearings\n";
      csv += "2026-04-08,High-Speed Mixer M-202,Inspection,1.2 hrs,Completed,Jane Doe,Regular inspection\n";
      csv += "2026-04-15,Centrifugal Pump P-101,Preventive,2.0 hrs,Completed,Bob Johnson,Oil change and filter\n";
      csv += "2026-04-20,Air Compressor C-401,Preventive,1.8 hrs,Completed,Alice Wong,Preventive maintenance\n";
      csv += "2026-04-28,Spray Dryer SD-301,Corrective,Scheduled,Pending,TBD,Bearing replacement needed\n\n";
      csv += "Summary Statistics\nTotal Activities,5\nCompleted,4\nPending,1\nTotal Downtime,9.5 hrs\n";
    } else if (reportType === "Financial") {
      csv += "Cost Savings Analysis - YTD 2026\n\n";
      csv += "Category,Reactive Cost,Predictive Cost,Savings,Savings %\n";
      csv += "Unplanned Downtime,$1850000,$620000,$1230000,66.5%\n";
      csv += "Emergency Repairs,$980000,$220000,$760000,77.6%\n";
      csv += "Spare Parts,$450000,$280000,$170000,37.8%\n";
      csv += "Labor Overtime,$320000,$180000,$140000,43.8%\n\n";
      csv += "Total Summary\nTotal Reactive Cost,$3600000\nTotal Predictive Cost,$1300000\n";
      csv += "Total Savings,$2300000\nROI,340%\nPayback Period,8.5 months\n";
    } else {
      csv += "Machine,Status,OEE %,Vibration (mm/s),Temperature (°C),Current (A),RUL (days)\n";
      csv += "Centrifugal Pump P-101,Healthy,94,3.2,68,42,87\n";
      csv += "High-Speed Mixer M-202,Warning,78,7.8,78,51,42\n";
      csv += "Spray Dryer SD-301,Critical,65,9.4,86,57,12\n";
      csv += "Air Compressor C-401,Healthy,96,2.9,65,38,91\n";
    }

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", `${reportTitle.replace(/\s+/g, "_")}_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownload = (title: string, type: string, format: string) => {
    if (format === "PDF") generatePDF(title, type);
    else if (format === "Excel") generateExcel(title, type);
  };

  const reports = [
    { title: "Monthly OEE Performance Report",  description: "Overall Equipment Effectiveness analysis for April 2026", date: "2026-04-28", type: "Performance", format: "PDF" },
    { title: "Maintenance Activity Log",         description: "Complete maintenance history and scheduled activities",    date: "2026-04-28", type: "Maintenance", format: "Excel" },
    { title: "Alert & Incident Summary",         description: "All alerts, incidents, and resolutions this month",        date: "2026-04-27", type: "Alerts",      format: "PDF" },
    { title: "AI Model Performance Metrics",     description: "Accuracy and prediction performance of all AI models",    date: "2026-04-26", type: "AI/ML",       format: "PDF" },
    { title: "Cost Savings Analysis",            description: "ROI and cost comparison vs reactive maintenance",          date: "2026-04-25", type: "Financial",   format: "Excel" },
    { title: "Asset Health Dashboard",           description: "Current status of all critical assets",                   date: "2026-04-28", type: "Assets",      format: "PDF" },
  ];

  const scheduled = [
    { name: "Weekly OEE Summary",       schedule: "Every Monday, 8:00 AM",   recipients: "plant-managers@kerrygroup.com" },
    { name: "Daily Alert Digest",       schedule: "Every day, 6:00 PM",       recipients: "operations@kerrygroup.com" },
    { name: "Monthly Executive Report", schedule: "1st of month, 9:00 AM",   recipients: "executives@kerrygroup.com" },
  ];

  // Shared style helpers
  const cardStyle: React.CSSProperties = {
    background: "#FFFFFF",
    border: "1px solid #DDD8D0",
    borderRadius: 20,
    padding: 24,
    boxShadow: "0 2px 12px rgba(112,150,209,0.06)",
  };

  const btnPrimary: React.CSSProperties = {
    background: "#7096D1",
    color: "#FFFFFF",
    border: "none",
    borderRadius: 12,
    padding: "10px 18px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    transition: "background 0.15s",
  };

  const btnSecondary: React.CSSProperties = {
    background: "#FFFFFF",
    color: "#2C2C3A",
    border: "1px solid #DDD8D0",
    borderRadius: 12,
    padding: "10px 18px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    fontSize: 14,
    cursor: "pointer",
    transition: "background 0.15s, border-color 0.15s",
  };

  const selectStyle: React.CSSProperties = {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: 14,
    color: "#2C2C3A",
    background: "#FFFFFF",
    border: "1px solid #DDD8D0",
    borderRadius: 10,
    padding: "9px 14px",
    outline: "none",
    cursor: "pointer",
  };

  return (
    <div className="space-y-7" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="text-2xl mb-1"
            style={{
              fontFamily: "'DM Serif Display', Georgia, serif",
              fontWeight: 400,
              color: "#2C2C3A",
            }}
          >
            Reports & Analytics
          </h2>
          <p className="text-sm" style={{ color: "#7B7B91" }}>
            Download and schedule automated reports
          </p>
        </div>
        <button
          style={btnPrimary}
          onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#5578B8")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#7096D1")}
        >
          <FileText className="w-4 h-4" />
          Generate Custom Report
        </button>
      </div>

      {/* ── Filters ── */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" style={{ color: "#7B7B91" }} />
          <select style={selectStyle}>
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Custom range</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4" style={{ color: "#7B7B91" }} />
          <select style={selectStyle}>
            <option>All Types</option>
            <option>Performance</option>
            <option>Maintenance</option>
            <option>Alerts</option>
            <option>AI/ML</option>
            <option>Financial</option>
          </select>
        </div>
      </div>

      {/* ── Report Cards ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {reports.map((report, idx) => (
          <div
            key={idx}
            style={cardStyle}
            className="transition-all duration-200 hover:-translate-y-0.5"
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 8px 28px rgba(112,150,209,0.14)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 2px 12px rgba(112,150,209,0.06)")
            }
          >
            {/* Badge row */}
            <div className="flex items-center gap-2 mb-3">
              <span
                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                style={{
                  background: "#EEF2FB",
                  color: "#7096D1",
                }}
              >
                {report.type}
              </span>
              <span className="text-xs" style={{ color: "#7B7B91" }}>
                {report.format}
              </span>
            </div>

            {/* Title + description */}
            <h3
              className="text-base mb-1.5"
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontWeight: 400,
                color: "#2C2C3A",
              }}
            >
              {report.title}
            </h3>
            <p className="text-sm mb-3" style={{ color: "#7B7B91" }}>
              {report.description}
            </p>
            <p className="text-xs mb-5" style={{ color: "#7B7B91" }}>
              Generated:{" "}
              {new Date(report.date).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                className="flex-1 flex items-center justify-center gap-2"
                style={btnPrimary}
                onClick={() => handleDownload(report.title, report.type, report.format)}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background = "#5578B8")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLButtonElement).style.background = "#7096D1")
                }
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                style={btnSecondary}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#EEF2FB";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#7096D1";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "#FFFFFF";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "#DDD8D0";
                }}
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ── Scheduled Reports ── */}
      <div style={cardStyle}>
        <h3
          className="text-xl mb-5"
          style={{
            fontFamily: "'DM Serif Display', Georgia, serif",
            fontWeight: 400,
            color: "#2C2C3A",
          }}
        >
          Scheduled Reports
        </h3>
        <div className="space-y-3">
          {scheduled.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 rounded-2xl transition-colors"
              style={{ background: "#F7F2EB", border: "1px solid #DDD8D0" }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background = "#EEF2FB")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLDivElement).style.background = "#F7F2EB")
              }
            >
              <div>
                <p className="text-sm font-semibold mb-0.5" style={{ color: "#2C2C3A" }}>
                  {item.name}
                </p>
                <p className="text-xs mb-0.5" style={{ color: "#7B7B91" }}>
                  {item.schedule}
                </p>
                <p className="text-xs font-mono" style={{ color: "#7B7B91" }}>
                  To: {item.recipients}
                </p>
              </div>
              <button
                className="text-sm font-medium transition-colors"
                style={{ color: "#7096D1", background: "none", border: "none", cursor: "pointer" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#5578B8")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#7096D1")}
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}