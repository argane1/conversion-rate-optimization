import React, { useState } from "react";
import { 
  Server, 
  Database, 
  Workflow, 
  Cpu, 
  ShieldAlert, 
  Zap, 
  ArrowRight, 
  Activity, 
  FileSpreadsheet, 
  CheckCircle,
  HelpCircle,
  LineChart,
  GitBranch,
  Network
} from "lucide-react";

export default function ArchitectureView() {
  const [activeNode, setActiveNode] = useState("pubsub");

  // Define architecture nodes with detail maps
  const architectureNodes = [
    {
      id: "ingress",
      name: "Shopify Webhooks Ingress",
      category: "INGRESS",
      icon: Server,
      tech: "GCP Cloud Run + HTTPS Load Balancer",
      throughput: "10,000+ requests / sec",
      security: "HMAC Shopify Signatures check + TLS 1.3",
      desc: "Receives raw event streams (orders/create, refunds/create) directly from Shopify Shopify hooks. Employs express rate-limiting to choke spikes."
    },
    {
      id: "pubsub",
      name: "GCP Pub/Sub Queue buffer",
      category: "QUEUE",
      icon: Zap,
      tech: "Google Cloud Pub/Sub",
      throughput: "Highly resilient pull-model buffer",
      security: "VPC Service Controls + IAM strict roles",
      desc: "Ingests raw event requests and decouples processing. Acts as a buffer to prevent e-commerce peak seasons (e.g. Black Friday) from crashing our AI Agents."
    },
    {
      id: "anonymizer",
      name: "GDPR Masking Service",
      category: "PII_SANID",
      icon: Database,
      tech: "Node.js Custom Cryptographic pipeline",
      throughput: "Sub-millisecond sanitization",
      security: "Regex masking + AES-256 GCM token vaulting",
      desc: "Instantly scrubs emails, credit card patterns, phone numbers, and full names before persisting or forwarding vectors to LLM servers, maintaining strict EU GDPR compliance."
    },
    {
      id: "gemini_router",
      name: "Gemini AI Agent Router",
      category: "COORDINATOR",
      icon: Workflow,
      tech: "Gemini 3.5 Flash (Router Core)",
      throughput: "LLM Orchestrated decision logic",
      security: "Server-side proxy, API key hidden from client",
      desc: "Acts as the 'brain' of Customer Pain Radar. Parses the complaint sentiment and dispatches the sanitized text to specialized downstream analysis sub-agents."
    },
    {
      id: "sub_agents",
      name: "Specialist AI Sub-Agents",
      category: "AI_WORKERS",
      icon: Cpu,
      tech: "Gemini Multi-Agent Logic",
      throughput: "Product, Shipping, Sizing agents",
      security: "Isolated function scopes",
      desc: "Specialist micro-models evaluating specific problems: Product Quality (snapped hinges), Shipping Delays (customs bottlenecks), and Sizing errors. Generates resolution plans."
    },
    {
      id: "analytics_db",
      name: "SaaS Analytics Datastore",
      category: "STORAGE",
      icon: Database,
      tech: "Secure Cloud Firestore (NoSQL)",
      throughput: "High frequency read/write queries",
      security: "At-rest encryption + Firestore Security Rules",
      desc: "Stores fully categorized analytics, emotional signals, pain point frequencies, and audit logs. Powers the Recharts dashboard indicators."
    }
  ];

  const currentNode = architectureNodes.find(n => n.id === activeNode) || architectureNodes[1];

  return (
    <div className="space-y-6 text-left">
      
      {/* Intro Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-1">
        <h3 className="text-lg font-bold text-slate-900 font-display">Enterprise High-Volume Infrastructure</h3>
        <p className="text-xs text-slate-400">
          Visualizing how thousands of Shopify customer interactions are ingested, anonymized, and parsed through Gemini AI agents in real-time. Click on any block to inspect specifications.
        </p>
      </div>

      {/* Interactive Flow Grid */}
      <div className="bg-[#0F172A] text-white rounded-2xl p-6 shadow-xl border border-slate-800 space-y-6 relative overflow-hidden">
        
        {/* Subtle grids design in background */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
          <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest flex items-center space-x-1.5">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Customer Pain Radar Cloud Topology Map</span>
          </span>
          <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2.5 py-0.5 rounded-full font-bold">
            Ingress Scale: 10k req/sec
          </span>
        </div>

        {/* The visual layout chain */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 pt-2 relative">
          
          {architectureNodes.map((node, i) => {
            const IconComp = node.icon;
            const isActive = node.id === activeNode;

            return (
              <React.Fragment key={node.id}>
                
                {/* Node Box */}
                <div 
                  onClick={() => setActiveNode(node.id)}
                  className={`p-4 rounded-xl border text-center cursor-pointer transition-all duration-350 ${
                    isActive 
                      ? "bg-indigo-600 border-indigo-400 text-white shadow-lg scale-105" 
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  <div className="mx-auto w-10 h-10 rounded-xl flex items-center justify-center bg-slate-955/90 mb-3 border border-slate-800">
                    <IconComp className={`w-4.5 h-4.5 ${isActive ? "text-white" : "text-indigo-400"}`} />
                  </div>

                  <span className="text-[9px] font-bold block uppercase tracking-wider text-indigo-300 font-mono">
                    {node.category}
                  </span>
                  
                  <h5 className="font-extrabold text-xs mt-1.5 line-clamp-1 font-display">
                    {node.name}
                  </h5>
                </div>

                {/* Connecting arrow separator (except for last node) */}
                {i < architectureNodes.length - 1 && (
                  <div className="hidden md:flex items-center justify-center text-slate-750 pointer-events-none">
                    <ArrowRight className="w-4 h-4 animate-pulse text-indigo-500/40" />
                  </div>
                )}

              </React.Fragment>
            );
          })}

        </div>

        {/* Selected Block Spec Board */}
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 text-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <span className="font-bold text-[11px] text-indigo-400 uppercase tracking-wider font-mono">
              🛠️ Component Specification Registry
            </span>
            <span className="text-slate-500 font-mono font-semibold">
              GCP Region: us-central1
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="md:col-span-2 space-y-1.5">
              <span className="text-[10px] text-slate-400 uppercase block font-bold font-mono">Active Component</span>
              <span className="text-sm font-extrabold text-white block font-display">{currentNode.name}</span>
              <p className="text-slate-300 leading-relaxed pt-1 font-sans">{currentNode.desc}</p>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-[9px] text-slate-400 uppercase block font-bold font-mono">Core Tech Stack</span>
                <span className="text-slate-200 font-bold font-mono text-[11px]">{currentNode.tech}</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase block font-bold font-mono">Capacity Limit</span>
                <span className="text-slate-200 font-semibold">{currentNode.throughput}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-[9px] text-slate-400 uppercase block font-bold font-mono">Security Checkpoint</span>
                <span className="text-slate-200 font-medium flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-emerald-450 rounded-full flex-shrink-0"></span>
                  <span>{currentNode.security}</span>
                </span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase block font-bold font-mono">State Synchronizer</span>
                <span className="text-emerald-450 font-bold flex items-center space-x-1 font-mono">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Verified OK</span>
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* AI routing multi-agent detail explanation */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center space-x-2">
          <Network className="w-5 h-5 text-indigo-500" />
          <h4 className="text-sm font-bold text-slate-900 font-display">AI Routing & Multi-Agent Intelligence Workflow</h4>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed font-semibold">
          Our platform does not rely on a single monolith model block. Instead, we utilize a tiered <strong>Multi-Agent workflow</strong>:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">1</span>
              <strong className="text-xs text-slate-800 font-sans block font-bold">Intent Routing</strong>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed mt-2.5 font-medium">
              Gemini acts as the routing orchestrator. It parses user feedback instantly to identify if the pain belongs to logistics, defective hinges, returns billing, or sizing guides.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">2</span>
              <strong className="text-xs text-slate-800 font-sans block font-bold">Worker Specialization</strong>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed mt-2.5 font-medium">
              Dedicated system instructions structure specialist outputs. The Product Quality agent understands metallurgy and alloy tolerances, while the Shipping agent references transit hubs.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="flex items-center space-x-1.5">
              <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">3</span>
              <strong className="text-xs text-slate-800 font-sans block font-bold">Decision Synthesis</strong>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed mt-2.5 font-medium">
              The findings are consolidated into structured metrics (Happiness indices, USD risk) and persisted cleanly to Cloud Firestore, firing real-time triggers to the client.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
