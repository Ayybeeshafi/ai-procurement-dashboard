import { useState } from "react";
import {
  Brain,
  Bot,
  FileText,
  TrendingUp,
  TrendingDown,
  Users,
  Shield,
  BarChart3,
  Cpu,
  Database,
  ArrowRight,
  ArrowDown,
  CheckCircle,
  AlertTriangle,
  Eye,
  Zap,
  Target,
  Layers,
  GitBranch,
  Network,
  ChevronDown,
  ChevronRight,
  Activity,
  Lock,
  Scale,
  UserCheck,
  Settings,
  Globe,
  ShoppingCart,
  FileSearch,
  MessageSquare,
  Workflow,
  CircleDot,
  ArrowUpRight,
  Minus,
  Filter,
  Clock,
  Flag,
  Milestone,
  Calendar,
  Search,
  Sparkles,
  Play,
  Circle,
} from "lucide-react";

const PWC = {
  orange: "#E8572A",
  dark: "#2D2D2D",
  white: "#FFFFFF",
  lightGrey: "#F5F5F5",
  midGrey: "#E0E0E0",
  textGrey: "#6B7280",
  orangeLight: "#FDF2EE",
  orangeMid: "#F9D4C4",
};

const tabs = [
  { id: "systems", label: "Systems & Technology", icon: Cpu },
  { id: "process", label: "Process Optimization", icon: Workflow },
  { id: "people", label: "People & Organization", icon: Users },
  { id: "governance", label: "Governance & Compliance", icon: Shield },
  { id: "performance", label: "Performance & Value", icon: BarChart3 },
];

function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "bg-gray-100 text-gray-700",
    ai: "bg-emerald-100 text-emerald-800",
    legacy: "bg-gray-100 text-gray-600",
    warning: "bg-amber-100 text-amber-800",
    orange: `text-white`,
    purple: "bg-purple-100 text-purple-800",
    red: "bg-red-100 text-red-800",
    automated: "bg-emerald-100 text-emerald-800",
    augmented: "bg-blue-100 text-blue-800",
    newrole: "text-white",
  };
  const style = variant === "orange" || variant === "newrole" ? { backgroundColor: PWC.orange } : {};
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${variants[variant]} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

function Card({ children, className = "", style: cardStyle = {} }) {
  return (
    <div
      className={`bg-white rounded-xl border shadow-sm ${className}`}
      style={{ borderColor: PWC.midGrey, ...cardStyle }}
    >
      {children}
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold" style={{ color: PWC.dark }}>
        {title}
      </h2>
      <p className="text-sm mt-1 max-w-3xl" style={{ color: PWC.textGrey }}>
        {subtitle}
      </p>
    </div>
  );
}

function MiniBar({ values, color = PWC.orange }) {
  const max = Math.max(...values);
  return (
    <div className="flex items-end gap-0.5 h-8">
      {values.map((v, i) => (
        <div
          key={i}
          className="rounded-sm"
          style={{
            width: 4,
            height: `${(v / max) * 100}%`,
            backgroundColor: i === values.length - 1 ? color : `${color}66`,
            minHeight: 2,
          }}
        />
      ))}
    </div>
  );
}

/* ───────────── 1. SYSTEMS & TECHNOLOGY ───────────── */
function SystemsSection() {
  const [selectedCapability, setSelectedCapability] = useState("spend-analytics");

  const legacySystems = [
    { name: "SAP S/4HANA", type: "ERP Core", icon: Database, desc: "Financial ledger, master data, and procurement backbone" },
    { name: "SAP Ariba", type: "P2P Platform", icon: ShoppingCart, desc: "Requisition-to-invoice and catalog management" },
    { name: "Jaggaer", type: "Sourcing Suite", icon: Globe, desc: "Strategic sourcing events, RFx, and e-auctions" },
    { name: "Icertis", type: "CLM", icon: FileText, desc: "Contract lifecycle management and obligation tracking" },
    { name: "Coupa", type: "Spend Mgmt", icon: BarChart3, desc: "Spend visibility, budgets, and compliance enforcement" },
    { name: "ServiceNow", type: "Workflow", icon: Settings, desc: "Approval orchestration and service request management" },
  ];

  const aiInjections = [
    { name: "Predictive Analytics Engine", desc: "ML-driven demand sensing and spend forecasting with 92% accuracy on a 12-month rolling horizon", icon: TrendingUp, connects: ["SAP S/4HANA", "Coupa"] },
    { name: "NLP Contract Analyzer", desc: "Transformer-based clause extraction, risk scoring, and obligation tracking across 14 legal frameworks", icon: FileSearch, connects: ["Icertis"] },
    { name: "Autonomous Sourcing Bots", desc: "Tail-spend automation handling POs under $50K with supplier matching, negotiation, and award logic", icon: Bot, connects: ["Jaggaer", "SAP Ariba"] },
    { name: "Gen AI Copilot Interface", desc: "Conversational procurement assistant for guided buying, policy Q&A, and real-time status tracking", icon: MessageSquare, connects: ["SAP Ariba", "ServiceNow"] },
  ];

  const capabilityMap = {
    "spend-analytics": { label: "Spend Analytics", aiLayer: "Predictive Spend Intelligence Engine", desc: "Real-time spend classification with 98.4% category accuracy, maverick spend detection, and savings opportunity identification" },
    "contract-review": { label: "Contract Review", aiLayer: "NLP Clause Risk Engine", desc: "Automated redline suggestions, non-standard clause flagging, and obligation extraction across 23 contract types" },
    "supplier-risk": { label: "Supplier Risk", aiLayer: "Continuous Risk Monitoring Platform", desc: "Multi-signal risk scoring combining financial health, ESG, geopolitical, and cyber risk indicators for Tier 1–3 suppliers" },
    "demand-planning": { label: "Demand Planning", aiLayer: "Demand Sensing Neural Network", desc: "Ensemble forecasting blending ERP consumption, market signals, and seasonal patterns to reduce forecast error by 34%" },
  };

  return (
    <div>
      <SectionHeader
        title="Systems & Technology Landscape"
        subtitle="Current-state legacy ecosystem with AI injection points, integration architecture, and capability mapping"
      />

      <div className="flex flex-wrap gap-3 mb-6">
        <Badge variant="legacy"><Database size={12} /> Legacy System</Badge>
        <Badge variant="orange"><Brain size={12} /> AI Injection Point</Badge>
        <Badge variant="purple"><Layers size={12} /> Integration Layer</Badge>
      </div>

      <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: PWC.textGrey }}>Current-State Ecosystem</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {legacySystems.map((sys) => (
          <Card key={sys.name} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: PWC.lightGrey }}>
                <sys.icon size={20} style={{ color: PWC.dark }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm" style={{ color: PWC.dark }}>{sys.name}</span>
                  <Badge variant="legacy">{sys.type}</Badge>
                </div>
                <p className="text-xs mt-1" style={{ color: PWC.textGrey }}>{sys.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Integration Layer */}
      <div className="relative mb-8">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t-2 border-dashed" style={{ borderColor: "#C084FC" }} /></div>
        <div className="relative flex justify-center">
          <div className="bg-purple-50 border-2 border-purple-300 rounded-xl px-6 py-3 flex items-center gap-3">
            <Network size={20} className="text-purple-600" />
            <div>
              <span className="font-bold text-purple-800 text-sm">Integration & Orchestration Layer</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {["REST / GraphQL APIs", "Event Bus (Kafka)", "Data Lake (Snowflake)", "Master Data Hub"].map((t) => (
                  <span key={t} className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Injections */}
      <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: PWC.textGrey }}>AI Intelligence Layer</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {aiInjections.map((ai) => (
          <Card key={ai.name} className="p-5 hover:shadow-md transition-shadow" style={{ borderLeft: `4px solid ${PWC.orange}` }}>
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg" style={{ backgroundColor: PWC.orange }}>
                <ai.icon size={20} className="text-white" />
              </div>
              <div className="flex-1">
                <span className="font-bold text-sm" style={{ color: PWC.dark }}>{ai.name}</span>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: PWC.textGrey }}>{ai.desc}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="text-xs" style={{ color: PWC.textGrey }}>Connects to:</span>
                  {ai.connects.map((c) => <Badge key={c} variant="default">{c}</Badge>)}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* AI Capability Selector */}
      <Card className="p-5" style={{ backgroundColor: PWC.orangeLight }}>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={18} style={{ color: PWC.orange }} />
          <span className="font-bold text-sm" style={{ color: PWC.dark }}>AI Capability Selector</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative">
            <select
              value={selectedCapability}
              onChange={(e) => setSelectedCapability(e.target.value)}
              className="appearance-none bg-white border rounded-lg px-4 py-2.5 pr-10 text-sm font-medium focus:outline-none focus:ring-2 cursor-pointer"
              style={{ borderColor: PWC.midGrey, color: PWC.dark, focusRingColor: PWC.orange }}
            >
              {Object.entries(capabilityMap).map(([key, val]) => (
                <option key={key} value={key}>{val.label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-3 pointer-events-none" style={{ color: PWC.textGrey }} />
          </div>
          <ArrowRight size={20} style={{ color: PWC.orange }} className="hidden sm:block" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold uppercase" style={{ color: PWC.orange }}>AI Layer</span>
              <span className="font-bold text-sm" style={{ color: PWC.dark }}>{capabilityMap[selectedCapability].aiLayer}</span>
            </div>
            <p className="text-xs" style={{ color: PWC.textGrey }}>{capabilityMap[selectedCapability].desc}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ───────────── 2. PROCESS OPTIMIZATION ───────────── */
function ProcessSection() {
  const currentState = [
    { name: "Demand Identification", type: "manual", detail: "Spreadsheet-based demand aggregation with 2–3 week lag" },
    { name: "Requisition Creation", type: "manual", detail: "Free-text requisitions with inconsistent coding and frequent rework" },
    { name: "Approval Routing", type: "manual", detail: "Email-based approvals averaging 4.2 days per cycle" },
    { name: "Sourcing & Selection", type: "manual", detail: "Manual RFQ creation, phone-based negotiations, limited supplier pool" },
    { name: "Contract Drafting", type: "manual", detail: "Template-based drafting with legal review bottleneck (avg 12 days)" },
    { name: "Purchase Order", type: "manual", detail: "Manual PO creation with 18% error rate requiring correction cycles" },
    { name: "Goods Receipt", type: "manual", detail: "Paper-based delivery confirmation with delayed system entry" },
    { name: "Invoice Processing", type: "manual", detail: "Manual 3-way matching; 34% exception rate, 6-day resolution time" },
    { name: "Payment Execution", type: "manual", detail: "Fixed payment runs missing early-pay discount opportunities" },
    { name: "Reporting & Analytics", type: "manual", detail: "Monthly static reports with limited drill-down capability" },
  ];

  const futureState = [
    { name: "Demand Identification", type: "ai", detail: "ML demand sensing with real-time signals; 92% forecast accuracy" },
    { name: "Requisition Creation", type: "ai", detail: "Gen AI copilot auto-fills and validates; guided buying enforcement" },
    { name: "Approval Routing", type: "hybrid", detail: "Smart routing auto-approves low-risk; flags exceptions for humans" },
    { name: "Sourcing & Selection", type: "ai", detail: "Autonomous bots for tail-spend; ML supplier scoring on cost, risk, ESG" },
    { name: "Contract Drafting", type: "hybrid", detail: "NLP drafts and redlines; strategic clauses reviewed by legal counsel" },
    { name: "Purchase Order", type: "ai", detail: "Auto-generated POs with dynamic pricing validation and dedup checks" },
    { name: "Goods Receipt", type: "hybrid", detail: "IoT-triggered receipts; computer vision QC with exception routing" },
    { name: "Invoice Processing", type: "ai", detail: "Touchless 3-way match via OCR + ML; 97.3% straight-through rate" },
    { name: "Payment Execution", type: "ai", detail: "Dynamic discounting and payment scheduling optimized to cash position" },
    { name: "Reporting & Analytics", type: "ai", detail: "Real-time dashboards with anomaly detection and predictive insights" },
  ];

  const typeColors = {
    manual: { bg: "#FEF3C7", border: "#F59E0B", text: "#92400E", label: "Manual" },
    ai: { bg: "#D1FAE5", border: PWC.orange, text: "#065F46", label: "AI-Automated" },
    hybrid: { bg: "#DBEAFE", border: "#3B82F6", text: "#1E40AF", label: "AI-Assisted" },
  };

  return (
    <div>
      <SectionHeader
        title="Process Optimization — Procure-to-Pay"
        subtitle="Before/after transformation view with automation classification at each workflow stage"
      />

      <div className="flex flex-wrap gap-4 mb-4">
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded" style={{ backgroundColor: "#F59E0B" }} /><span className="text-sm" style={{ color: PWC.dark }}>Manual</span></div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded" style={{ backgroundColor: PWC.orange }} /><span className="text-sm" style={{ color: PWC.dark }}>AI-Automated</span></div>
        <div className="flex items-center gap-2"><div className="w-4 h-4 rounded" style={{ backgroundColor: "#3B82F6" }} /><span className="text-sm" style={{ color: PWC.dark }}>AI-Assisted (HITL)</span></div>
      </div>

      {/* Formula */}
      <Card className="p-4 mb-6" style={{ backgroundColor: PWC.lightGrey }}>
        <div className="flex items-center gap-2 text-xs">
          <Zap size={14} style={{ color: PWC.orange }} />
          <span className="font-mono font-semibold" style={{ color: PWC.dark }}>
            Cycle Time Reduction = (Manual Steps Eliminated ÷ Total Process Steps) × 100% = (7 ÷ 10) × 100% = <span style={{ color: PWC.orange }}>70%</span>
          </span>
        </div>
      </Card>

      {/* Split panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current State */}
        <div>
          <div className="flex items-center gap-2 mb-4 pb-2" style={{ borderBottom: `2px solid ${PWC.midGrey}` }}>
            <Clock size={16} style={{ color: PWC.textGrey }} />
            <span className="font-bold text-sm" style={{ color: PWC.dark }}>Current State</span>
            <Badge variant="warning">Avg Cycle: 14 days</Badge>
          </div>
          <div className="space-y-2">
            {currentState.map((step, idx) => {
              const c = typeColors[step.type];
              return (
                <div key={step.name} className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: c.border }}>{idx + 1}</div>
                  <div className="flex-1 p-3 rounded-lg border" style={{ backgroundColor: c.bg, borderColor: c.border + "44" }}>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-xs" style={{ color: PWC.dark }}>{step.name}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded font-semibold" style={{ backgroundColor: c.border + "22", color: c.text }}>{c.label}</span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: PWC.textGrey }}>{step.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Future State */}
        <div>
          <div className="flex items-center gap-2 mb-4 pb-2" style={{ borderBottom: `2px solid ${PWC.orange}` }}>
            <Sparkles size={16} style={{ color: PWC.orange }} />
            <span className="font-bold text-sm" style={{ color: PWC.dark }}>AI-Enabled Future State</span>
            <Badge variant="orange">Avg Cycle: 3.8 days</Badge>
          </div>
          <div className="space-y-2">
            {futureState.map((step, idx) => {
              const c = typeColors[step.type];
              return (
                <div key={step.name} className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: c.border }}>{idx + 1}</div>
                  <div className="flex-1 p-3 rounded-lg border" style={{ backgroundColor: c.bg, borderColor: c.border + "44" }}>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-xs" style={{ color: PWC.dark }}>{step.name}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded font-semibold" style={{ backgroundColor: c.border + "22", color: c.text }}>{c.label}</span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: PWC.textGrey }}>{step.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Summary */}
      <Card className="mt-8 p-5" style={{ backgroundColor: PWC.lightGrey }}>
        <div className="flex flex-wrap gap-8 justify-center">
          {[
            { label: "Steps Fully Automated", value: "7/10", color: PWC.orange },
            { label: "Cycle Time Reduction", value: "73%", color: PWC.orange },
            { label: "Exception Rate", value: "34% → 2.7%", color: "#059669" },
            { label: "Straight-Through Rate", value: "97.3%", color: "#059669" },
          ].map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-2xl font-bold" style={{ color: m.color }}>{m.value}</div>
              <div className="text-xs font-semibold" style={{ color: PWC.dark }}>{m.label}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ───────────── 3. PEOPLE & ORGANIZATION ───────────── */
function PeopleSection() {
  const [filter, setFilter] = useState("all");

  const roles = [
    { role: "Procurement Analyst", current: "Manual spend reporting, data entry, reconciliation", future: "AI insight interpretation, exception investigation, model monitoring", change: "Augmented" },
    { role: "Category Manager", current: "RFP creation, manual market research, vendor calls", future: "AI-recommended category strategies, scenario modeling, ESG integration", change: "Augmented" },
    { role: "Contract Administrator", current: "Manual clause review, obligation tracking, filing", future: "NLP-flagged risk review, automated compliance oversight", change: "Augmented" },
    { role: "Buyer / Purchase Officer", current: "PO creation, price comparison, order tracking", future: "Bot-managed tail-spend oversight, strategic negotiation", change: "Automated" },
    { role: "Accounts Payable Clerk", current: "Invoice matching, exception handling, payment scheduling", future: "Touchless processing oversight, dynamic discount approval", change: "Automated" },
    { role: "Supplier Onboarding Coordinator", current: "Document collection, form processing, data entry", future: "AI-verified credential checks, automated risk screening", change: "Automated" },
    { role: "Procurement Data Scientist", current: "— (New Role)", future: "ML model development, spend pattern analysis, forecasting optimization", change: "New Role" },
    { role: "AI Ops Lead", current: "— (New Role)", future: "Model lifecycle management, drift monitoring, deployment orchestration", change: "New Role" },
    { role: "Prompt Engineer for Sourcing", current: "— (New Role)", future: "Gen AI prompt design, copilot tuning, guided buying optimization", change: "New Role" },
    { role: "Supplier Risk AI Analyst", current: "— (New Role)", future: "Multi-signal risk model tuning, continuous monitoring, escalation triage", change: "New Role" },
  ];

  const changeColors = {
    Automated: { bg: "bg-emerald-100", text: "text-emerald-800", dot: "#059669" },
    Augmented: { bg: "bg-blue-100", text: "text-blue-800", dot: "#2563EB" },
    "New Role": { bg: "", text: "text-white", dot: PWC.orange },
  };

  const filtered = filter === "all" ? roles : roles.filter((r) => r.change === filter);

  return (
    <div>
      <SectionHeader
        title="People & Organization Transformation"
        subtitle="Role transformation matrix showing the shift from tactical execution to AI-augmented strategic work"
      />

      {/* Filter buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <Filter size={16} style={{ color: PWC.textGrey }} />
        <span className="text-xs font-semibold" style={{ color: PWC.textGrey }}>Filter by Change Type:</span>
        {["all", "Automated", "Augmented", "New Role"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
            style={{
              backgroundColor: filter === f ? PWC.orange : PWC.white,
              color: filter === f ? PWC.white : PWC.dark,
              borderColor: filter === f ? PWC.orange : PWC.midGrey,
            }}
          >
            {f === "all" ? "All Roles" : f}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ backgroundColor: PWC.dark }}>
                <th className="text-left px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider">Role</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider">Current Focus</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider">Future Focus</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-white uppercase tracking-wider">Change Type</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, idx) => {
                const cc = changeColors[r.change];
                return (
                  <tr key={r.role} className="border-t" style={{ borderColor: PWC.midGrey, backgroundColor: idx % 2 === 0 ? PWC.white : PWC.lightGrey }}>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-sm" style={{ color: PWC.dark }}>{r.role}</span>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: r.current.startsWith("—") ? PWC.textGrey : PWC.dark }}>
                      {r.current}
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: PWC.dark }}>
                      {r.future}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={r.change === "Automated" ? "automated" : r.change === "Augmented" ? "augmented" : "newrole"}>
                        {r.change}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Summary stats */}
      <Card className="mt-6 p-5" style={{ backgroundColor: PWC.orangeLight }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Roles Redefined", value: "6", sub: "existing positions transformed" },
            { label: "New AI-Native Roles", value: "4", sub: "created to manage AI capabilities" },
            { label: "FTE Shift to Strategic", value: "35%", sub: "reallocation from transactional" },
            { label: "Upskilling Investment", value: "$2.4M", sub: "annual training & certification" },
          ].map((m) => (
            <div key={m.label} className="text-center">
              <div className="text-xl font-bold" style={{ color: PWC.orange }}>{m.value}</div>
              <div className="text-xs font-semibold" style={{ color: PWC.dark }}>{m.label}</div>
              <div className="text-xs" style={{ color: PWC.textGrey }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ───────────── 4. GOVERNANCE & COMPLIANCE ───────────── */
function GovernanceSection() {
  const hitlCheckpoints = [
    { stage: "Sourcing Award > $250K", trigger: "Contract value exceeds autonomous threshold", reviewer: "Category Director", risk: "High" },
    { stage: "Non-Standard Contract Clauses", trigger: "NLP flags deviation from approved playbook", reviewer: "Legal Counsel", risk: "High" },
    { stage: "Supplier Onboarding (High Risk)", trigger: "Risk score ≥ 7/10 or sanctioned-country nexus", reviewer: "Compliance Officer", risk: "Critical" },
    { stage: "Invoice Exception > 5%", trigger: "Variance exceeds tolerance or unmatched line items", reviewer: "AP Manager", risk: "Medium" },
    { stage: "Spend Anomaly Detection", trigger: "Statistical outlier flagged by ML monitoring model", reviewer: "Procurement VP", risk: "Medium" },
    { stage: "Model Retraining Approval", trigger: "Quarterly schedule or accuracy drift > 3%", reviewer: "AI Center of Excellence", risk: "Low" },
  ];

  const riskColors = { Critical: "#DC2626", High: "#EA580C", Medium: "#D97706", Low: "#059669" };

  const raciMatrix = [
    { decision: "Tail-Spend PO (< $10K)", ai: "Autonomous", analyst: "—", director: "—", cpo: "—", legal: "—", compliance: "Informed" },
    { decision: "Strategic Source Award", ai: "Recommends", analyst: "Consulted", director: "Approves", cpo: "Informed", legal: "—", compliance: "Informed" },
    { decision: "Contract Execution", ai: "Drafts & Redlines", analyst: "—", director: "Consulted", cpo: "—", legal: "Approves", compliance: "Informed" },
    { decision: "Supplier Risk Escalation", ai: "Detects & Scores", analyst: "Investigates", director: "Decides", cpo: "Escalation", legal: "Consulted", compliance: "Approves" },
    { decision: "Invoice Exception", ai: "Auto-Resolves (< 5%)", analyst: "Reviews", director: "—", cpo: "—", legal: "—", compliance: "—" },
    { decision: "Model Deployment", ai: "Proposes", analyst: "Tests", director: "—", cpo: "Approves", legal: "—", compliance: "Consulted" },
  ];

  const cellColor = (val) => {
    if (val === "Approves" || val === "Autonomous") return { bg: `${PWC.orange}18`, color: PWC.orange, fontWeight: 700 };
    if (val === "Recommends" || val === "Detects & Scores" || val === "Drafts & Redlines" || val === "Auto-Resolves (< 5%)" || val === "Proposes") return { bg: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 };
    if (val === "—") return { bg: "transparent", color: PWC.midGrey, fontWeight: 400 };
    return { bg: "transparent", color: PWC.dark, fontWeight: 500 };
  };

  const ethicsPillars = [
    { pillar: "Accountability", icon: UserCheck, items: ["Named AI model owners per domain", "RACI matrix linking AI outputs to decision-makers", "Quarterly AI governance board review with CPO sponsorship"] },
    { pillar: "Auditability", icon: Eye, items: ["Full decision-trace logging for every AI recommendation", "Immutable audit trail in compliance data lake (7-year retention)", "Annual third-party AI audit by independent assessor"] },
    { pillar: "Bias Controls", icon: Scale, items: ["Fairness metrics monitored across supplier demographics", "Diverse training data validation before model deployment", "Automated bias detection alerts with root-cause analysis"] },
    { pillar: "Escalation Paths", icon: GitBranch, items: ["3-tier: AI → Analyst → Director → CPO", "Automated kill-switch for models exceeding error thresholds", "Real-time alerts on critical exceptions via integration channels"] },
  ];

  return (
    <div>
      <SectionHeader
        title="Governance & Compliance Framework"
        subtitle="Human-in-the-Loop checkpoints, RACI responsibility matrix, and AI ethics controls"
      />

      {/* Governance Formula */}
      <Card className="p-4 mb-6" style={{ backgroundColor: PWC.lightGrey }}>
        <div className="flex items-center gap-2 text-xs">
          <Shield size={14} style={{ color: PWC.orange }} />
          <span className="font-mono font-semibold" style={{ color: PWC.dark }}>
            Governance Risk Score = (Decision Autonomy Level × Data Sensitivity) ÷ Audit Coverage = (0.8 × 0.9) ÷ 0.95 = <span style={{ color: PWC.orange }}>0.76 (Moderate — HITL Required)</span>
          </span>
        </div>
      </Card>

      {/* HITL Checkpoints */}
      <h3 className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: PWC.textGrey }}>
        <Eye size={14} /> Human-in-the-Loop Checkpoints
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        {hitlCheckpoints.map((cp) => (
          <Card key={cp.stage} className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-full rounded-full shrink-0" style={{ backgroundColor: riskColors[cp.risk], minHeight: 40 }} />
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm" style={{ color: PWC.dark }}>{cp.stage}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{ backgroundColor: riskColors[cp.risk] }}>{cp.risk}</span>
                </div>
                <p className="text-xs mt-1" style={{ color: PWC.textGrey }}><strong>Trigger:</strong> {cp.trigger}</p>
                <p className="text-xs" style={{ color: PWC.textGrey }}><strong>Reviewer:</strong> {cp.reviewer}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* RACI Matrix */}
      <h3 className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: PWC.textGrey }}>
        <Users size={14} /> Decision Authority Matrix (RACI)
      </h3>
      <Card className="overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ backgroundColor: PWC.dark }}>
                {["Decision Type", "AI System", "Analyst", "Director", "CPO", "Legal", "Compliance"].map((h) => (
                  <th key={h} className="text-left px-3 py-2.5 text-white font-semibold uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {raciMatrix.map((row, idx) => (
                <tr key={row.decision} style={{ backgroundColor: idx % 2 === 0 ? PWC.white : PWC.lightGrey, borderTop: `1px solid ${PWC.midGrey}` }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: PWC.dark }}>{row.decision}</td>
                  {[row.ai, row.analyst, row.director, row.cpo, row.legal, row.compliance].map((val, ci) => {
                    const s = cellColor(val);
                    return (
                      <td key={ci} className="px-3 py-2.5" style={{ backgroundColor: s.bg, color: s.color, fontWeight: s.fontWeight }}>{val}</td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Ethics Framework */}
      <h3 className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: PWC.textGrey }}>
        <Shield size={14} /> AI Ethics & Controls Framework
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ethicsPillars.map((p) => (
          <Card key={p.pillar} className="p-5" style={{ borderLeft: `4px solid ${PWC.orange}` }}>
            <div className="flex items-center gap-2 mb-3">
              <p.icon size={18} style={{ color: PWC.orange }} />
              <span className="font-bold text-sm" style={{ color: PWC.dark }}>{p.pillar}</span>
            </div>
            <ul className="space-y-2">
              {p.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs" style={{ color: PWC.dark }}>
                  <CheckCircle size={14} className="shrink-0 mt-0.5" style={{ color: "#059669" }} />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ───────────── 5. PERFORMANCE & VALUE ───────────── */
function PerformanceSection() {
  const kpis = [
    { title: "Cost-to-Serve Reduction", value: "42%", sub: "$18.50/PO → $10.73/PO", target: "50%", progress: 84, sparkline: [30, 32, 35, 33, 37, 38, 40, 42], icon: TrendingDown, color: "#059669" },
    { title: "AI Decision Accuracy", value: "94.7%", sub: "Up from 89.2% last quarter", target: "96%", progress: 98, sparkline: [82, 85, 87, 89, 90, 92, 93, 94.7], icon: Brain, color: "#2563EB" },
    { title: "Automated Sourcing %", value: "67%", sub: "Tail-spend < $50K fully automated", target: "80%", progress: 84, sparkline: [20, 28, 35, 42, 48, 55, 61, 67], icon: Bot, color: "#7C3AED" },
    { title: "Cycle Time Reduction", value: "73%", sub: "14 days → 3.8 days avg P2P", target: "80%", progress: 91, sparkline: [30, 38, 45, 52, 58, 64, 69, 73], icon: Zap, color: PWC.orange },
    { title: "Supplier Risk Coverage", value: "91%", sub: "Continuous monitoring Tier 1–2", target: "95%", progress: 96, sparkline: [55, 62, 68, 74, 79, 84, 88, 91], icon: Shield, color: "#DC2626" },
    { title: "Touchless Invoice Rate", value: "97.3%", sub: "3-way match automation", target: "99%", progress: 98, sparkline: [60, 68, 75, 82, 88, 92, 95, 97.3], icon: CheckCircle, color: "#059669" },
  ];

  const valueDrivers = [
    { category: "Direct Savings", value: "$12.8M", desc: "Negotiation optimization + demand consolidation" },
    { category: "Process Efficiency", value: "$6.4M", desc: "FTE reallocation and cycle time gains" },
    { category: "Risk Avoidance", value: "$3.2M", desc: "Early supplier risk detection and contract compliance" },
    { category: "Working Capital", value: "$8.1M", desc: "Dynamic discounting and payment term optimization" },
  ];

  return (
    <div>
      <SectionHeader
        title="Performance & Value Tracking"
        subtitle="Real-time KPI monitoring and value realization across the AI-augmented procurement operating model"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {kpis.map((kpi) => (
          <Card key={kpi.title} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: `${kpi.color}15` }}>
                <kpi.icon size={20} style={{ color: kpi.color }} />
              </div>
              <MiniBar values={kpi.sparkline} color={kpi.color} />
            </div>
            <div className="text-3xl font-bold mb-1" style={{ color: kpi.color }}>{kpi.value}</div>
            <div className="text-sm font-semibold mb-0.5" style={{ color: PWC.dark }}>{kpi.title}</div>
            <p className="text-xs mb-3" style={{ color: PWC.textGrey }}>{kpi.sub}</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-full h-2 overflow-hidden" style={{ backgroundColor: PWC.midGrey }}>
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${kpi.progress}%`, backgroundColor: kpi.color }} />
              </div>
              <span className="text-xs whitespace-nowrap" style={{ color: PWC.textGrey }}>Target: {kpi.target}</span>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <ArrowUpRight size={14} style={{ color: "#059669" }} />
              <span className="text-xs font-semibold" style={{ color: "#059669" }}>On track</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Value at Stake */}
      <Card className="p-6 text-white" style={{ background: `linear-gradient(135deg, ${PWC.dark} 0%, #1a1a2e 100%)` }}>
        <h3 className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#9CA3AF" }}>Annualized Value at Stake</h3>
        <div className="text-4xl font-bold text-white mb-6">$30.5M</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {valueDrivers.map((vd) => (
            <div key={vd.category} className="rounded-lg p-4" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
              <div className="text-xl font-bold" style={{ color: PWC.orange }}>{vd.value}</div>
              <div className="text-sm font-semibold text-white mt-1">{vd.category}</div>
              <div className="text-xs mt-1" style={{ color: "#9CA3AF" }}>{vd.desc}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ───────────── ROADMAP STRIP ───────────── */
function RoadmapStrip() {
  const phases = [
    {
      phase: "Phase 1: Quick Wins",
      period: "0–6 Months",
      initiatives: [
        "Deploy Gen AI copilot for guided buying and policy Q&A",
        "Activate touchless invoice processing (OCR + ML matching)",
        "Launch spend classification AI for category accuracy uplift",
        "Pilot autonomous sourcing bots for tail-spend < $10K",
      ],
    },
    {
      phase: "Phase 2: Scale",
      period: "6–18 Months",
      initiatives: [
        "Extend autonomous sourcing to all tail-spend < $50K",
        "Deploy NLP contract analyzer across all active agreements",
        "Implement predictive demand sensing for top 20 categories",
        "Establish AI Center of Excellence with dedicated headcount",
      ],
    },
    {
      phase: "Phase 3: Optimize",
      period: "18–36 Months",
      initiatives: [
        "Full autonomous procurement for standardized categories",
        "Continuous supplier risk monitoring with ESG integration",
        "Self-optimizing sourcing strategies via reinforcement learning",
        "Enterprise-wide AI governance maturity certification",
      ],
    },
  ];

  return (
    <div className="mt-8">
      <div className="mb-4">
        <h3 className="text-lg font-bold" style={{ color: PWC.dark }}>Transformation Roadmap</h3>
        <p className="text-xs" style={{ color: PWC.textGrey }}>Phased delivery plan from quick wins to enterprise-scale optimization</p>
      </div>

      {/* Timeline bar */}
      <div className="relative mb-4">
        <div className="h-2 rounded-full" style={{ backgroundColor: PWC.midGrey }}>
          <div className="h-full rounded-full" style={{ backgroundColor: PWC.orange, width: "33%" }} />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs font-bold" style={{ color: PWC.orange }}>Today</span>
          <span className="text-xs" style={{ color: PWC.textGrey }}>6 mo</span>
          <span className="text-xs" style={{ color: PWC.textGrey }}>18 mo</span>
          <span className="text-xs" style={{ color: PWC.textGrey }}>36 mo</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {phases.map((p, idx) => (
          <Card key={p.phase} className="p-5" style={{ borderTop: `4px solid ${idx === 0 ? PWC.orange : idx === 1 ? "#D97706" : "#059669"}` }}>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: idx === 0 ? PWC.orange : idx === 1 ? "#D97706" : "#059669" }} />
              <span className="font-bold text-sm" style={{ color: PWC.dark }}>{p.phase}</span>
            </div>
            <span className="text-xs font-semibold mb-3 block" style={{ color: PWC.textGrey }}>{p.period}</span>
            <ul className="space-y-2">
              {p.initiatives.map((init) => (
                <li key={init} className="flex items-start gap-2 text-xs" style={{ color: PWC.dark }}>
                  <ChevronRight size={12} className="shrink-0 mt-0.5" style={{ color: PWC.orange }} />
                  {init}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ───────────── MAIN DASHBOARD ───────────── */
export default function TOMDashboard() {
  const [activeTab, setActiveTab] = useState("systems");

  const renderSection = () => {
    switch (activeTab) {
      case "systems": return <SystemsSection />;
      case "process": return <ProcessSection />;
      case "people": return <PeopleSection />;
      case "governance": return <GovernanceSection />;
      case "performance": return <PerformanceSection />;
      default: return <SystemsSection />;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: PWC.lightGrey }}>
      {/* Header */}
      <div className="bg-white sticky top-0 z-10" style={{ borderBottom: `1px solid ${PWC.midGrey}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ backgroundColor: PWC.orange }}>
                <Brain size={22} className="text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold leading-tight" style={{ color: PWC.dark }}>AI Procurement Transformation</h1>
                <p className="text-xs" style={{ color: PWC.textGrey }}>Target Operating Model — Executive Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-xs font-semibold px-3 py-1.5 rounded-full" style={{ backgroundColor: PWC.orangeLight, color: PWC.orange }}>
                PwC Advisory
              </span>
              <Badge variant="orange"><CircleDot size={10} /> Live v2.4</Badge>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex overflow-x-auto gap-1 -mb-px">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors"
                  style={{
                    borderBottomColor: isActive ? PWC.orange : "transparent",
                    color: isActive ? PWC.orange : PWC.textGrey,
                  }}
                >
                  <tab.icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {renderSection()}
        <RoadmapStrip />
      </div>

      {/* Footer */}
      <div className="bg-white py-4 mt-8" style={{ borderTop: `1px solid ${PWC.midGrey}` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs" style={{ color: PWC.textGrey }}>Confidential — Prepared for Executive Steering Committee</span>
          <span className="text-xs" style={{ color: PWC.textGrey }}>PwC AI Strategy & Procurement Transformation Practice • 2024</span>
        </div>
      </div>
    </div>
  );
}
