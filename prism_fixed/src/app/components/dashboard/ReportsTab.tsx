import { Download, FileText, Calendar, Filter } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function ReportsTab() {
  const generatePDF = (reportTitle: string, reportType: string) => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.text("PRISM Dashboard", 14, 20);
    doc.setFontSize(10);
    doc.text("Kerry Group Cikarang Plant", 14, 27);

    // Report Title
    doc.setFontSize(16);
    doc.text(reportTitle, 14, 40);

    // Report Info
    doc.setFontSize(10);
    doc.text(`Type: ${reportType}`, 14, 48);
    doc.text(`Generated: ${new Date().toLocaleString('id-ID')}`, 14, 54);

    // Add line
    doc.setLineWidth(0.5);
    doc.line(14, 58, 196, 58);

    // Content based on report type
    if (reportType === "Performance") {
      // OEE Performance Data
      doc.setFontSize(12);
      doc.text("Overall Equipment Effectiveness (OEE) Summary", 14, 68);

      autoTable(doc, {
        startY: 72,
        head: [['Machine', 'OEE (%)', 'Availability', 'Performance', 'Quality']],
        body: [
          ['Centrifugal Pump P-101', '94', '97.2%', '98.1%', '98.8%'],
          ['High-Speed Mixer M-202', '78', '89.5%', '91.2%', '95.6%'],
          ['Spray Dryer SD-301', '65', '85.3%', '82.7%', '92.1%'],
          ['Air Compressor C-401', '96', '98.1%', '99.0%', '98.9%'],
        ],
      });

      doc.text("Key Metrics:", 14, (doc as any).lastAutoTable.finalY + 10);
      doc.text("• Overall OEE: 83.2%", 14, (doc as any).lastAutoTable.finalY + 18);
      doc.text("• Improvement vs last month: +5.2%", 14, (doc as any).lastAutoTable.finalY + 24);
      doc.text("• Target: 85% (On track)", 14, (doc as any).lastAutoTable.finalY + 30);

    } else if (reportType === "Maintenance") {
      doc.setFontSize(12);
      doc.text("Maintenance Activity Log - April 2026", 14, 68);

      autoTable(doc, {
        startY: 72,
        head: [['Date', 'Machine', 'Type', 'Duration', 'Status']],
        body: [
          ['2026-04-01', 'Spray Dryer SD-301', 'Preventive', '4.5 hrs', 'Completed'],
          ['2026-04-08', 'Mixer M-202', 'Inspection', '1.2 hrs', 'Completed'],
          ['2026-04-15', 'Pump P-101', 'Preventive', '2.0 hrs', 'Completed'],
          ['2026-04-20', 'Compressor C-401', 'Preventive', '1.8 hrs', 'Completed'],
          ['2026-04-28', 'Dryer SD-301', 'Corrective', 'Scheduled', 'Pending'],
        ],
      });

    } else if (reportType === "Alerts") {
      doc.setFontSize(12);
      doc.text("Alert & Incident Summary - April 2026", 14, 68);

      autoTable(doc, {
        startY: 72,
        head: [['Date', 'Machine', 'Severity', 'Issue', 'Status']],
        body: [
          ['2026-04-28', 'Spray Dryer SD-301', 'High', 'Bearing wear detected', 'Active'],
          ['2026-04-28', 'Mixer M-202', 'Medium', 'Temperature trending up', 'Active'],
          ['2026-04-27', 'Pump P-101', 'Low', 'Minor vibration spike', 'Resolved'],
          ['2026-04-25', 'Compressor C-401', 'Low', 'Oil level check', 'Resolved'],
        ],
      });

      doc.text("Summary:", 14, (doc as any).lastAutoTable.finalY + 10);
      doc.text("• Total Alerts: 4", 14, (doc as any).lastAutoTable.finalY + 18);
      doc.text("• High Priority: 1", 14, (doc as any).lastAutoTable.finalY + 24);
      doc.text("• Medium Priority: 1", 14, (doc as any).lastAutoTable.finalY + 30);
      doc.text("• Resolved: 2", 14, (doc as any).lastAutoTable.finalY + 36);

    } else if (reportType === "AI/ML") {
      doc.setFontSize(12);
      doc.text("AI Model Performance Metrics", 14, 68);

      autoTable(doc, {
        startY: 72,
        head: [['Model', 'Accuracy', 'Precision', 'Recall', 'F1-Score']],
        body: [
          ['Isolation Forest', '94.2%', '92.8%', '95.1%', '93.9%'],
          ['LSTM Predictor', '91.7%', '90.3%', '93.2%', '91.7%'],
          ['XGBoost + SHAP', '88.9%', '87.5%', '90.4%', '88.9%'],
        ],
      });

      doc.text("Model Performance Summary:", 14, (doc as any).lastAutoTable.finalY + 10);
      doc.text("• Average Accuracy: 91.6%", 14, (doc as any).lastAutoTable.finalY + 18);
      doc.text("• Prediction Horizon: 30 days", 14, (doc as any).lastAutoTable.finalY + 24);
      doc.text("• False Positive Rate: 6.2%", 14, (doc as any).lastAutoTable.finalY + 30);

    } else if (reportType === "Financial") {
      doc.setFontSize(12);
      doc.text("Cost Savings Analysis - YTD 2026", 14, 68);

      autoTable(doc, {
        startY: 72,
        head: [['Category', 'Reactive Cost', 'Predictive Cost', 'Savings']],
        body: [
          ['Unplanned Downtime', '$1,850,000', '$620,000', '$1,230,000'],
          ['Emergency Repairs', '$980,000', '$220,000', '$760,000'],
          ['Spare Parts', '$450,000', '$280,000', '$170,000'],
          ['Labor Overtime', '$320,000', '$180,000', '$140,000'],
        ],
      });

      doc.text("Total Savings: $2,300,000", 14, (doc as any).lastAutoTable.finalY + 10);
      doc.text("ROI: 340%", 14, (doc as any).lastAutoTable.finalY + 18);
      doc.text("Payback Period: 8.5 months", 14, (doc as any).lastAutoTable.finalY + 24);

    } else if (reportType === "Assets") {
      doc.setFontSize(12);
      doc.text("Asset Health Dashboard", 14, 68);

      autoTable(doc, {
        startY: 72,
        head: [['Asset', 'Status', 'RUL (days)', 'Vibration', 'Temp (°C)']],
        body: [
          ['Pump P-101', 'Healthy', '87', '3.2 mm/s', '68'],
          ['Mixer M-202', 'Warning', '42', '7.8 mm/s', '78'],
          ['Dryer SD-301', 'Critical', '12', '9.4 mm/s', '86'],
          ['Compressor C-401', 'Healthy', '91', '2.9 mm/s', '65'],
        ],
      });

      doc.text("Fleet Health Summary:", 14, (doc as any).lastAutoTable.finalY + 10);
      doc.text("• Healthy Assets: 2 (50%)", 14, (doc as any).lastAutoTable.finalY + 18);
      doc.text("• Warning Status: 1 (25%)", 14, (doc as any).lastAutoTable.finalY + 24);
      doc.text("• Critical Status: 1 (25%)", 14, (doc as any).lastAutoTable.finalY + 30);
    }

    // Footer
    const pageCount = (doc as any).internal.getNumberOfPages();
    doc.setFontSize(8);
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.text(
        `Page ${i} of ${pageCount} - Generated by PRISM Dashboard`,
        14,
        doc.internal.pageSize.height - 10
      );
    }

    // Save PDF
    doc.save(`${reportTitle.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const generateExcel = (reportTitle: string, reportType: string) => {
    let csvContent = "";

    // Header
    csvContent += "PRISM Dashboard Report\n";
    csvContent += "Kerry Group Cikarang Plant\n";
    csvContent += `Report: ${reportTitle}\n`;
    csvContent += `Type: ${reportType}\n`;
    csvContent += `Generated: ${new Date().toLocaleString('id-ID')}\n\n`;

    // Data based on report type
    if (reportType === "Maintenance") {
      csvContent += "Maintenance Activity Log - April 2026\n\n";
      csvContent += "Date,Machine,Type,Duration,Status,Technician,Notes\n";
      csvContent += "2026-04-01,Spray Dryer SD-301,Preventive,4.5 hrs,Completed,John Smith,Replaced bearings\n";
      csvContent += "2026-04-08,High-Speed Mixer M-202,Inspection,1.2 hrs,Completed,Jane Doe,Regular inspection\n";
      csvContent += "2026-04-15,Centrifugal Pump P-101,Preventive,2.0 hrs,Completed,Bob Johnson,Oil change and filter\n";
      csvContent += "2026-04-20,Air Compressor C-401,Preventive,1.8 hrs,Completed,Alice Wong,Preventive maintenance\n";
      csvContent += "2026-04-28,Spray Dryer SD-301,Corrective,Scheduled,Pending,TBD,Bearing replacement needed\n\n";
      csvContent += "Summary Statistics\n";
      csvContent += "Total Activities,5\n";
      csvContent += "Completed,4\n";
      csvContent += "Pending,1\n";
      csvContent += "Total Downtime,9.5 hrs\n";
    } else if (reportType === "Financial") {
      csvContent += "Cost Savings Analysis - YTD 2026\n\n";
      csvContent += "Category,Reactive Maintenance Cost,Predictive Maintenance Cost,Savings,Savings %\n";
      csvContent += "Unplanned Downtime,$1850000,$620000,$1230000,66.5%\n";
      csvContent += "Emergency Repairs,$980000,$220000,$760000,77.6%\n";
      csvContent += "Spare Parts,$450000,$280000,$170000,37.8%\n";
      csvContent += "Labor Overtime,$320000,$180000,$140000,43.8%\n\n";
      csvContent += "Total Summary\n";
      csvContent += "Total Reactive Cost,$3600000\n";
      csvContent += "Total Predictive Cost,$1300000\n";
      csvContent += "Total Savings,$2300000\n";
      csvContent += "ROI,340%\n";
      csvContent += "Payback Period,8.5 months\n";
    } else {
      // Generic data
      csvContent += "Machine,Status,OEE %,Vibration (mm/s),Temperature (°C),Current (A),RUL (days)\n";
      csvContent += "Centrifugal Pump P-101,Healthy,94,3.2,68,42,87\n";
      csvContent += "High-Speed Mixer M-202,Warning,78,7.8,78,51,42\n";
      csvContent += "Spray Dryer SD-301,Critical,65,9.4,86,57,12\n";
      csvContent += "Air Compressor C-401,Healthy,96,2.9,65,38,91\n";
    }

    // Create download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${reportTitle.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownload = (reportTitle: string, reportType: string, format: string) => {
    if (format === "PDF") {
      generatePDF(reportTitle, reportType);
    } else if (format === "Excel") {
      generateExcel(reportTitle, reportType);
    }
  };
  const reports = [
    {
      title: "Monthly OEE Performance Report",
      description: "Overall Equipment Effectiveness analysis for April 2026",
      date: "2026-04-28",
      type: "Performance",
      format: "PDF"
    },
    {
      title: "Maintenance Activity Log",
      description: "Complete maintenance history and scheduled activities",
      date: "2026-04-28",
      type: "Maintenance",
      format: "Excel"
    },
    {
      title: "Alert & Incident Summary",
      description: "All alerts, incidents, and resolutions this month",
      date: "2026-04-27",
      type: "Alerts",
      format: "PDF"
    },
    {
      title: "AI Model Performance Metrics",
      description: "Accuracy and prediction performance of all AI models",
      date: "2026-04-26",
      type: "AI/ML",
      format: "PDF"
    },
    {
      title: "Cost Savings Analysis",
      description: "ROI and cost comparison vs reactive maintenance",
      date: "2026-04-25",
      type: "Financial",
      format: "Excel"
    },
    {
      title: "Asset Health Dashboard",
      description: "Current status of all critical assets",
      date: "2026-04-28",
      type: "Assets",
      format: "PDF"
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl mb-1" style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--near-black)' }}>
            Reports & Analytics
          </h2>
          <p className="text-sm" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
            Download and schedule automated reports
          </p>
        </div>
        <button className="bg-[var(--electric-blue)] text-white px-4 py-2.5 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}>
          <FileText className="w-4 h-4" />
          Generate Custom Report
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[var(--muted-gray)]" />
          <select
            className="px-4 py-2.5 border border-[var(--border-gray)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--electric-blue)] focus:border-transparent"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 3 months</option>
            <option>Custom range</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-[var(--muted-gray)]" />
          <select
            className="px-4 py-2.5 border border-[var(--border-gray)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--electric-blue)] focus:border-transparent"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <option>All Types</option>
            <option>Performance</option>
            <option>Maintenance</option>
            <option>Alerts</option>
            <option>AI/ML</option>
            <option>Financial</option>
          </select>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reports.map((report, idx) => (
          <div key={idx} className="bg-white rounded-lg border border-[var(--border-gray)] p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="px-2 py-0.5 rounded text-xs"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 500,
                      backgroundColor: 'var(--electric-blue)/10',
                      color: 'var(--electric-blue)'
                    }}
                  >
                    {report.type}
                  </span>
                  <span
                    className="text-xs"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}
                  >
                    {report.format}
                  </span>
                </div>
                <h3 className="text-base mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
                  {report.title}
                </h3>
                <p className="text-sm mb-3" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  {report.description}
                </p>
                <div className="text-xs" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  Generated: {new Date(report.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleDownload(report.title, report.type, report.format)}
                className="flex-1 bg-[var(--electric-blue)] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button className="px-4 py-2 border border-[var(--border-gray)] rounded-lg hover:bg-[var(--off-white)] transition-colors" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, color: 'var(--near-black)' }}>
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Scheduled Reports */}
      <div className="bg-white rounded-lg border border-[var(--border-gray)] p-6">
        <h3 className="text-base mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, color: 'var(--near-black)' }}>
          Scheduled Reports
        </h3>
        <div className="space-y-3">
          {[
            { name: "Weekly OEE Summary", schedule: "Every Monday, 8:00 AM", recipients: "plant-managers@kerrygroup.com" },
            { name: "Daily Alert Digest", schedule: "Every day, 6:00 PM", recipients: "operations@kerrygroup.com" },
            { name: "Monthly Executive Report", schedule: "1st of month, 9:00 AM", recipients: "executives@kerrygroup.com" },
          ].map((scheduled, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-[var(--border-gray)]">
              <div>
                <div className="text-sm mb-1" style={{ fontFamily: 'var(--font-body)', fontWeight: 500, color: 'var(--near-black)' }}>
                  {scheduled.name}
                </div>
                <div className="text-xs mb-0.5" style={{ fontFamily: 'var(--font-body)', color: 'var(--muted-gray)' }}>
                  {scheduled.schedule}
                </div>
                <div className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted-gray)' }}>
                  To: {scheduled.recipients}
                </div>
              </div>
              <button className="text-sm text-[var(--electric-blue)] hover:underline" style={{ fontFamily: 'var(--font-body)' }}>
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
