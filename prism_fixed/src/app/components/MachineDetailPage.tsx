import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  AlertTriangle,
  Zap,
  Thermometer,
  Activity,
  Clock,
  Sparkles,
  RefreshCw,
  ShieldAlert,
  TrendingDown,
  Wrench,
  BadgeAlert,
  CheckCircle2,
  FlaskConical,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Issue {
  level: "critical" | "warning" | "low";
  source: "isolation_forest" | "lstm" | "xgboost";
  title: string;
  desc: string;
  confidence: number;
}

interface FoodSafetyParam {
  label: string;
  value: string;
  status: "safe" | "warning" | "danger";
  threshold: string;
}

interface Machine {
  id: string;
  name: string;
  type: string;
  status: "healthy" | "warning" | "critical";
  location: string;
  vibration: number;
  temperature: number;
  current: number;
  rul: number;
  mtbf: number;
  mttr: number;
  uptime: number;
  lastMaintenance: string;
  image: string;
  issues: Issue[];
  foodSafety: FoodSafetyParam[];
}

const machineData: Record<string, Machine> = {
  "P-101": {
    id: "P-101",
    name: "Centrifugal Pump P-101",
    type: "Pump",
    status: "healthy",
    location: "Processing Line A",
    vibration: 3.2,
    temperature: 68,
    current: 42,
    rul: 87,
    mtbf: 720,
    mttr: 2.1,
    uptime: 97.2,
    lastMaintenance: "2026-04-15",
    image:
      "https://images.unsplash.com/photo-1765218933298-dc55fdfb517a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    issues: [
      {
        level: "warning",
        source: "isolation_forest",
        title: "Thermal deviation detected",
        desc: "Temperature 8°C above nominal baseline. Isolation Forest flagged anomaly in thermal signature — possible inadequate lubrication or bearing friction.",
        confidence: 91.3,
      },
      {
        level: "low",
        source: "xgboost",
        title: "Seal leakage risk (SHAP-identified)",
        desc: "XGBoost+SHAP identified pressure differential as primary risk driver. Current trajectory approaching seal failure threshold within estimated 3 weeks.",
        confidence: 78.5,
      },
    ],
    foodSafety: [
      {
        label: "Process Temp Range",
        value: "68°C",
        status: "warning",
        threshold: "≤ 60°C nominal",
      },
      {
        label: "Vibration Threshold",
        value: "3.2 mm/s",
        status: "safe",
        threshold: "< 7.1 mm/s",
      },
      {
        label: "Contamination Risk",
        value: "Low",
        status: "safe",
        threshold: "No deviation",
      },
    ],
  },
  "M-202": {
    id: "M-202",
    name: "High-Speed Mixer M-202",
    type: "Mixer",
    status: "warning",
    location: "Processing Line B",
    vibration: 7.8,
    temperature: 78,
    current: 51,
    rul: 42,
    mtbf: 580,
    mttr: 3.8,
    uptime: 89.5,
    lastMaintenance: "2026-03-28",
    image:
      "https://images.unsplash.com/photo-1764114235916-74de69e6851f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    issues: [
      {
        level: "critical",
        source: "isolation_forest",
        title: "Vibration exceeds safe threshold",
        desc: "Isolation Forest detected sustained vibration at 7.8 mm/s — exceeding the 7.1 mm/s safe operating limit. Pattern consistent with early rotor imbalance or bearing race damage.",
        confidence: 94.2,
      },
      {
        level: "critical",
        source: "lstm",
        title: "Motor thermal trajectory — failure predicted",
        desc: "LSTM time-series model predicts motor temperature will breach 85°C insulation limit within 9–14 days based on current degradation rate. Immediate intervention recommended.",
        confidence: 91.7,
      },
      {
        level: "warning",
        source: "xgboost",
        title: "Current draw anomaly (SHAP: motor load)",
        desc: "XGBoost+SHAP identifies motor load as primary contributor to current anomaly. Elevated current at 51A may indicate mechanical resistance from misalignment or worn coupling.",
        confidence: 87.4,
      },
    ],
    foodSafety: [
      {
        label: "Vibration vs. Mix Quality",
        value: "7.8 mm/s",
        status: "danger",
        threshold: "< 7.1 mm/s",
      },
      {
        label: "Heat Transfer Risk",
        value: "78°C motor",
        status: "warning",
        threshold: "< 75°C recommended",
      },
      {
        label: "Product Contamination Risk",
        value: "Medium",
        status: "warning",
        threshold: "Monitor closely",
      },
    ],
  },
  "SD-301": {
    id: "SD-301",
    name: "Spray Dryer SD-301",
    type: "Dryer",
    status: "critical",
    location: "Drying Section",
    vibration: 9.4,
    temperature: 86,
    current: 57,
    rul: 12,
    mtbf: 450,
    mttr: 5.2,
    uptime: 85.3,
    lastMaintenance: "2026-04-01",
    image:
      "https://images.unsplash.com/photo-1717386255773-1e3037c81788?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    issues: [
      {
        level: "critical",
        source: "lstm",
        title: "RUL critical — 12 days to predicted failure",
        desc: "LSTM model projects full failure within 12 days based on multivariate degradation trend (vibration + thermal + current). Unplanned downtime risk is HIGH. Schedule emergency maintenance immediately.",
        confidence: 92.8,
      },
      {
        level: "critical",
        source: "isolation_forest",
        title: "Multi-sensor anomaly cluster detected",
        desc: "Isolation Forest flagged simultaneous anomalies across all three sensor streams. Co-occurring deviations in vibration (9.4 mm/s), temperature (86°C), and current (57A) indicate cascading degradation.",
        confidence: 94.2,
      },
      {
        level: "critical",
        source: "xgboost",
        title: "Vibration identified as primary failure driver (SHAP)",
        desc: "XGBoost+SHAP root cause analysis: excessive vibration is the dominant failure signal (SHAP contribution: 68%). Secondary factors: thermal accumulation (21%) and current overload (11%).",
        confidence: 88.9,
      },
    ],
    foodSafety: [
      {
        label: "Drying Chamber Temp",
        value: "86°C",
        status: "danger",
        threshold: "Operational limit: 85°C",
      },
      {
        label: "Vibration — Product Impact",
        value: "9.4 mm/s",
        status: "danger",
        threshold: "< 7.1 mm/s",
      },
      {
        label: "Contamination Risk",
        value: "High",
        status: "danger",
        threshold: "Immediate inspection required",
      },
    ],
  },
  "C-401": {
    id: "C-401",
    name: "Air Compressor C-401",
    type: "Compressor",
    status: "healthy",
    location: "Utility Room",
    vibration: 2.9,
    temperature: 65,
    current: 38,
    rul: 91,
    mtbf: 850,
    mttr: 1.5,
    uptime: 98.1,
    lastMaintenance: "2026-04-20",
    image:
      "https://images.unsplash.com/photo-1717386255785-59c670564341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    issues: [],
    foodSafety: [
      {
        label: "Air Quality Output",
        value: "Normal",
        status: "safe",
        threshold: "Within spec",
      },
      {
        label: "Pressure Stability",
        value: "Stable",
        status: "safe",
        threshold: "No deviation",
      },
      {
        label: "Contamination Risk",
        value: "None",
        status: "safe",
        threshold: "No risk detected",
      },
    ],
  },
};

const MODEL_META = {
  isolation_forest: {
    label: "Isolation Forest",
    color: "#0EA5E9",
    desc: "Unsupervised anomaly detection",
  },
  lstm: {
    label: "LSTM Predictor",
    color: "#8B5CF6",
    desc: "RUL time-series prediction",
  },
  xgboost: {
    label: "XGBoost + SHAP",
    color: "#10B981",
    desc: "Root cause analysis",
  },
};

const ISSUE_COLORS = {
  critical: {
    dot: "#EF4444",
    bg: "#FEF2F2",
    border: "#FECACA",
    text: "#991B1B",
  },
  warning: {
    dot: "var(--amber)",
    bg: "#FFFBEB",
    border: "#FDE68A",
    text: "#92400E",
  },
  low: { dot: "#EAB308", bg: "#FEFCE8", border: "#FEF08A", text: "#713F12" },
};

const FOOD_SAFETY_COLORS = {
  safe: { bg: "#F0FDF4", text: "#166534", dot: "#22C55E" },
  warning: { bg: "#FFFBEB", text: "#92400E", dot: "var(--amber)" },
  danger: { bg: "#FEF2F2", text: "#991B1B", dot: "#EF4444" },
};

export function MachineDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const machine = id ? machineData[id] : null;

  const [aiText, setAiText] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    if (machine) fetchAI();
  }, [id]);

  async function fetchAI() {
    if (!machine) return;
    setLoadingAI(true);
    setAiText("");

    const issuesSummary =
      machine.issues.length > 0
        ? machine.issues
            .map(
              (i) =>
                `- [${i.level.toUpperCase()}] ${i.title} (detected by ${MODEL_META[i.source].label}, confidence: ${i.confidence}%): ${i.desc}`,
            )
            .join("\n")
        : "- No anomalies detected. All sensors within normal operating range.";

    const foodSafetySummary = machine.foodSafety
      .map(
        (f) =>
          `- ${f.label}: ${f.value} (status: ${f.status}, threshold: ${f.threshold})`,
      )
      .join("\n");

    const prompt = `You are PRISM, an industrial AI maintenance advisor for Kerry Group Cikarang — a food and beverage manufacturing plant. You use insights from three AI models: Isolation Forest (anomaly detection), LSTM (RUL/failure prediction), and XGBoost+SHAP (root cause analysis).

Asset Information:
- Machine: ${machine.name} (${machine.type})
- Location: ${machine.location}
- Status: ${machine.status.toUpperCase()}

Live Sensor Readings:
- Vibration: ${machine.vibration} mm/s
- Temperature: ${machine.temperature}°C
- Current Draw: ${machine.current} A
- Remaining Useful Life (RUL): ${machine.rul} days
- MTBF: ${machine.mtbf} hours | MTTR: ${machine.mttr} hours | Uptime: ${machine.uptime}%

AI Model Detections:
${issuesSummary}

Food Safety Parameters:
${foodSafetySummary}

Based on this data, provide exactly 3 prioritized maintenance recommendations. Each must reference which AI model supports the action and consider food manufacturing safety implications.

Format EXACTLY as:
1. Action Title: One clear sentence on what to do, referencing the supporting AI model and food safety impact where relevant.
2. Action Title: One clear sentence on what to do, referencing the supporting AI model and food safety impact where relevant.
3. Action Title: One clear sentence on what to do, referencing the supporting AI model and food safety impact where relevant.

No extra text, no markdown, no preamble.`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      setAiText(
        data.content?.[0]?.text ?? "Unable to retrieve recommendation.",
      );
    } catch {
      setAiText("Connection error. Please check your network and retry.");
    } finally {
      setLoadingAI(false);
    }
  }

  if (!machine) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <p
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--muted-gray)",
            }}
          >
            Machine not found.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 text-sm rounded-lg border border-[var(--border-gray)]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const statusConfig = {
    healthy: {
      label: "Healthy",
      bg: "bg-teal-50",
      text: "text-teal-700",
      dot: "var(--teal)",
    },
    warning: {
      label: "Warning",
      bg: "bg-amber-50",
      text: "text-amber-700",
      dot: "var(--amber)",
    },
    critical: {
      label: "Critical",
      bg: "bg-red-50",
      text: "text-red-600",
      dot: "#EF4444",
    },
  }[machine.status];

  const isVibHigh = machine.vibration > 7;
  const isTempHigh = machine.temperature > 75;
  const isCurrHigh = machine.current > 50;
  const isRulLow = machine.rul < 30;

  const parseAI = (text: string) => {
    const lines = text.split("\n").filter((l) => /^\d+\./.test(l.trim()));
    if (lines.length === 0)
      return [{ title: "PRISM Recommendation", desc: text }];
    return lines.map((line) => {
      const clean = line.replace(/^\d+\.\s*/, "");
      const colon = clean.indexOf(":");
      return colon > 0
        ? {
            title: clean.slice(0, colon).trim(),
            desc: clean.slice(colon + 1).trim(),
          }
        : { title: clean, desc: "" };
    });
  };

  const sensorMetrics = [
    {
      label: "Vibration",
      value: machine.vibration,
      unit: "mm/s",
      icon: Activity,
      warn: isVibHigh,
      threshold: "Safe < 7.1 mm/s",
    },
    {
      label: "Temperature",
      value: machine.temperature,
      unit: "°C",
      icon: Thermometer,
      warn: isTempHigh,
      threshold: "Nominal ≤ 75°C",
    },
    {
      label: "Current Draw",
      value: machine.current,
      unit: "A",
      icon: Zap,
      warn: isCurrHigh,
      threshold: "Normal < 50A",
    },
    {
      label: "RUL",
      value: machine.rul,
      unit: "days",
      icon: Clock,
      warn: isRulLow,
      threshold: "LSTM prediction",
    },
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        background: "var(--off-white, #F9FAFB)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* ── Top nav ── */}
      <div className="bg-white border-b border-[var(--border-gray)] px-6 py-3 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-1.5 text-sm hover:opacity-70 transition-opacity"
              style={{ color: "var(--muted-gray)" }}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <span style={{ color: "var(--border-gray)" }}>|</span>
            <span className="text-xs" style={{ color: "var(--muted-gray)" }}>
              Machines
            </span>
            <span className="text-xs" style={{ color: "var(--muted-gray)" }}>
              ›
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: "var(--near-black)" }}
            >
              {machine.name}
            </span>
          </div>
          <span
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${statusConfig.bg} ${statusConfig.text}`}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: statusConfig.dot }}
            />
            {statusConfig.label}
          </span>
        </div>
      </div>

      <div className="w-full px-6 py-5 space-y-4">
        {/* ── Header card: image | machine info | sensor readings ── */}
        <div
          className="bg-white rounded-lg border border-[var(--border-gray)] overflow-hidden flex"
          style={{ minHeight: 148 }}
        >
          {/* Image */}
          <div className="w-40 flex-shrink-0">
            <ImageWithFallback
              src={machine.image}
              alt={machine.name}
              className="w-full h-full object-cover grayscale"
            />
          </div>

          {/* Machine info + reliability metrics */}
          <div
            className="flex-1 px-5 py-4 border-r border-[var(--border-gray)]"
            style={{ minWidth: 0 }}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p
                  className="text-xs mb-0.5"
                  style={{ color: "var(--muted-gray)" }}
                >
                  {machine.type} · {machine.id}
                </p>
                <h1
                  className="text-lg leading-tight"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    color: "var(--near-black)",
                  }}
                >
                  {machine.name}
                </h1>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "var(--muted-gray)" }}
                >
                  {machine.location}
                </p>
              </div>
              {machine.status === "critical" && (
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold flex-shrink-0"
                  style={{
                    background: "#FEF2F2",
                    color: "#991B1B",
                    border: "1px solid #FECACA",
                  }}
                >
                  <BadgeAlert className="w-3.5 h-3.5" />
                  Immediate action required
                </div>
              )}
            </div>

            {/* Reliability metrics */}
            <div className="grid grid-cols-4 gap-3 pt-3 border-t border-[var(--border-gray)]">
              {[
                {
                  label: "MTBF",
                  value: `${machine.mtbf} hrs`,
                  icon: TrendingDown,
                  color: "var(--teal)",
                },
                {
                  label: "MTTR",
                  value: `${machine.mttr} hrs`,
                  icon: Wrench,
                  color: "var(--amber)",
                },
                {
                  label: "Uptime",
                  value: `${machine.uptime}%`,
                  icon: Activity,
                  color: machine.uptime > 95 ? "var(--teal)" : "#EF4444",
                },
                {
                  label: "Last maintenance",
                  value: new Date(machine.lastMaintenance).toLocaleDateString(
                    "id-ID",
                    {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    },
                  ),
                  icon: Clock,
                  color: "var(--muted-gray)",
                },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div key={m.label}>
                    <div className="flex items-center gap-1 mb-0.5">
                      <Icon className="w-3 h-3" style={{ color: m.color }} />
                      <span
                        className="text-xs"
                        style={{ color: "var(--muted-gray)" }}
                      >
                        {m.label}
                      </span>
                    </div>
                    <p
                      className="text-sm font-semibold"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--near-black)",
                      }}
                    >
                      {m.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live sensor readings — 2×2 compact grid */}
          <div className="w-80 flex-shrink-0 p-4">
            <p
              className="text-xs font-semibold mb-2.5"
              style={{ color: "var(--muted-gray)" }}
            >
              Live Sensor Readings
            </p>
            <div className="grid grid-cols-2 gap-2">
              {sensorMetrics.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.label}
                    className="rounded-lg p-3"
                    style={{
                      background: m.warn ? "#FEF2F2" : "#F9FAFB",
                      border: `1px solid ${m.warn ? "#FECACA" : "var(--border-gray)"}`,
                    }}
                  >
                    <div className="flex items-center gap-1 mb-1">
                      <Icon
                        className="w-3 h-3"
                        style={{
                          color: m.warn ? "#EF4444" : "var(--muted-gray)",
                        }}
                      />
                      <span
                        className="text-xs"
                        style={{ color: "var(--muted-gray)" }}
                      >
                        {m.label}
                      </span>
                    </div>
                    <div
                      className="text-xl font-bold leading-none"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: m.warn ? "#EF4444" : "var(--near-black)",
                      }}
                    >
                      {m.value}
                      <span
                        className="text-xs font-normal ml-0.5"
                        style={{ color: "var(--muted-gray)" }}
                      >
                        {m.unit}
                      </span>
                    </div>
                    {m.label === "RUL" ? (
                      <div className="mt-1.5 h-1 rounded-full bg-gray-200">
                        <div
                          className="h-1 rounded-full"
                          style={{
                            width: `${Math.min(machine.rul, 100)}%`,
                            background: isRulLow
                              ? "#EF4444"
                              : machine.rul < 60
                                ? "var(--amber)"
                                : "var(--teal)",
                          }}
                        />
                      </div>
                    ) : (
                      <p
                        className="text-xs mt-0.5 truncate"
                        style={{ color: "var(--muted-gray)", fontSize: 10 }}
                      >
                        {m.threshold}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Main 3-column grid: Issues | AI Recs | Food Safety ── */}
        <div className="grid grid-cols-3 gap-4 items-start">
          {/* Col 1 — AI-Detected Issues */}
          <div className="bg-white rounded-lg border border-[var(--border-gray)] p-5">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle
                className="w-4 h-4"
                style={{ color: "var(--amber)" }}
              />
              <h2
                className="text-sm font-semibold"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--near-black)",
                }}
              >
                AI-Detected Issues
              </h2>
              <span
                className="ml-auto text-xs px-2 py-0.5 rounded-full bg-gray-100"
                style={{ color: "var(--muted-gray)" }}
              >
                {machine.issues.length} detected
              </span>
            </div>

            {machine.issues.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <CheckCircle2
                  className="w-8 h-8"
                  style={{ color: "var(--teal)" }}
                />
                <p
                  className="text-sm text-center"
                  style={{ color: "var(--muted-gray)" }}
                >
                  All three AI models report normal operation.
                  <br />
                  No anomalies detected.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {machine.issues.map((issue, i) => {
                  const c = ISSUE_COLORS[issue.level];
                  const model = MODEL_META[issue.source];
                  return (
                    <div
                      key={i}
                      className="rounded-lg p-3.5"
                      style={{
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                      }}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                          style={{ background: c.dot }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span
                              className="text-xs font-semibold"
                              style={{ color: c.text }}
                            >
                              {issue.level.toUpperCase()}
                            </span>
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{
                                background: "white",
                                color: model.color,
                                border: `1px solid ${model.color}30`,
                              }}
                            >
                              {model.label}
                            </span>
                            <span
                              className="text-xs ml-auto"
                              style={{ color: "var(--muted-gray)" }}
                            >
                              {issue.confidence}% confidence
                            </span>
                          </div>
                          <p
                            className="text-sm font-semibold mb-1"
                            style={{ color: "var(--near-black)" }}
                          >
                            {issue.title}
                          </p>
                          <p
                            className="text-xs leading-relaxed"
                            style={{ color: "var(--muted-gray)" }}
                          >
                            {issue.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Col 2 — PRISM AI Recommendation */}
          <div className="bg-white rounded-lg border border-[var(--border-gray)] p-5">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4" style={{ color: "#7C3AED" }} />
              <h2
                className="text-sm font-semibold"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--near-black)",
                }}
              >
                PRISM Maintenance Recommendation
              </h2>
            </div>
            <p className="text-xs mb-4" style={{ color: "var(--muted-gray)" }}>
              Generated from Isolation Forest · LSTM · XGBoost+SHAP
            </p>

            {loadingAI ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex gap-3 p-3 rounded-lg animate-pulse"
                    style={{ background: "#F5F3FF" }}
                  >
                    <div className="w-6 h-6 rounded-full bg-purple-200 flex-shrink-0" />
                    <div className="flex-1 space-y-2 py-0.5">
                      <div className="h-3 bg-purple-200 rounded w-2/3" />
                      <div className="h-2 bg-purple-100 rounded w-full" />
                      <div className="h-2 bg-purple-100 rounded w-4/5" />
                    </div>
                  </div>
                ))}
                <p
                  className="text-xs text-center pt-1"
                  style={{ color: "var(--muted-gray)" }}
                >
                  Analyzing sensor data across AI models...
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {parseAI(aiText).map((rec, i) => (
                    <div
                      key={i}
                      className="flex gap-3 p-3.5 rounded-lg"
                      style={{
                        background: "#F5F3FF",
                        border: "1px solid #EDE9FE",
                      }}
                    >
                      <span
                        className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                        style={{ background: "#7C3AED", color: "white" }}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p
                          className="text-sm font-semibold mb-0.5"
                          style={{ color: "var(--near-black)" }}
                        >
                          {rec.title}
                        </p>
                        {rec.desc && (
                          <p
                            className="text-xs leading-relaxed"
                            style={{ color: "var(--muted-gray)" }}
                          >
                            {rec.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={fetchAI}
                  className="mt-3 flex items-center gap-1.5 text-xs hover:opacity-70 transition-opacity"
                  style={{ color: "#7C3AED" }}
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Re-analyze with PRISM
                </button>
              </>
            )}
          </div>

          {/* Col 3 — Food Safety Parameters */}
          <div className="bg-white rounded-lg border border-[var(--border-gray)] p-5">
            <div className="flex items-center gap-2 mb-4">
              <FlaskConical className="w-4 h-4" style={{ color: "#0EA5E9" }} />
              <h2
                className="text-sm font-semibold"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--near-black)",
                }}
              >
                Food Safety Parameters
              </h2>
            </div>
            <span
              className="inline-flex text-xs px-2 py-0.5 rounded-full mb-4"
              style={{
                background: "#F0F9FF",
                color: "#0369A1",
                border: "1px solid #BAE6FD",
              }}
            >
              Kerry Group HACCP Monitoring
            </span>

            <div className="space-y-2.5">
              {machine.foodSafety.map((param, i) => {
                const c = FOOD_SAFETY_COLORS[param.status];
                return (
                  <div
                    key={i}
                    className="rounded-lg p-3.5"
                    style={{ background: c.bg }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: c.dot }}
                        />
                        <span
                          className="text-xs font-semibold"
                          style={{ color: c.text }}
                        >
                          {param.status === "safe"
                            ? "SAFE"
                            : param.status === "warning"
                              ? "MONITOR"
                              : "ALERT"}
                        </span>
                      </div>
                      <span
                        className="text-base font-bold"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: c.text,
                        }}
                      >
                        {param.value}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <p
                        className="text-sm font-semibold"
                        style={{ color: "var(--near-black)" }}
                      >
                        {param.label}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--muted-gray)" }}
                      >
                        {param.threshold}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Critical alert banner ── */}
      {machine.status === "critical" && (
        <div
          className="fixed bottom-0 left-0 right-0 z-20"
          style={{ background: "#EF4444", borderTop: "1px solid #DC2626" }}
        >
          <div className="px-6 py-3 flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-white flex-shrink-0" />
            <p className="text-sm font-semibold text-white">
              CRITICAL ALERT — {machine.name}: PRISM predicts failure within{" "}
              {machine.rul} days. Immediate maintenance intervention required to
              prevent unplanned downtime and food safety risk.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
