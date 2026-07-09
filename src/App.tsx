import React, { useState, useEffect } from "react";
import { CustomerInteraction, AuditLog } from "./types";
import DashboardView from "./components/DashboardView";
import AnalyticsView from "./components/AnalyticsView";
import ProductIntelligence from "./components/ProductIntelligence";
import IntegrationCenter from "./components/IntegrationCenter";
import SecurityView from "./components/SecurityView";
import ArchitectureView from "./components/ArchitectureView";

import { 
  LayoutDashboard, 
  MessageSquare, 
  Package, 
  Zap, 
  ShieldCheck, 
  Workflow, 
  Sparkles, 
  HelpCircle,
  RefreshCw,
  AlertCircle
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [interactions, setInteractions] = useState<CustomerInteraction[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // Fetch initial data registers from server on mount
  const fetchData = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const [ticketsRes, logsRes] = await Promise.all([
        fetch("/api/tickets"),
        fetch("/api/audit-logs")
      ]);

      if (!ticketsRes.ok || !logsRes.ok) {
        throw new Error("SaaS server failed to respond. Verify that port 3000 is running correctly.");
      }

      const ticketsData = await ticketsRes.json();
      const logsData = await logsRes.json();

      setInteractions(ticketsData.interactions || []);
      setAuditLogs(logsData.logs || []);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Failed to load data pipelines from backend.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Action handlers connected to Express REST API
  const handleAddTicket = async (text: string, details: Partial<CustomerInteraction>) => {
    try {
      const res = await fetch("/api/tickets/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, ...details })
      });
      const data = await res.json();
      if (data.success) {
        // Refresh ticket feeds
        fetchData();
        return data;
      } else {
        throw new Error(data.error || "Analysis pipeline failed.");
      }
    } catch (err: any) {
      alert("Error submitting ticket: " + err.message);
      throw err;
    }
  };

  const handleAnonymizeTicket = async (id: string) => {
    try {
      const res = await fetch("/api/tickets/anonymize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, requesterName: "rachidargane@gmail.com" })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
        return data;
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      console.error(err);
      throw err;
    }
  };

  const handleForgetTicket = async (id: string, email: string) => {
    try {
      const res = await fetch("/api/tickets/forget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, userEmail: email, requesterName: "rachidargane@gmail.com" })
      });
      const data = await res.json();
      if (data.success) {
        fetchData();
        return data;
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      console.error(err);
      throw err;
    }
  };

  // Manual client audit log logger
  const handleAddAuditLog = async (action: string, details: string, category: string, status: string) => {
    try {
      await fetch("/api/audit-logs/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          details,
          category,
          status,
          actor: "rachidargane@gmail.com",
          role: "SecOps Architect"
        })
      });
      fetchData();
    } catch (err) {
      console.error("Failed to append audit log", err);
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView interactions={interactions} onNavigateToTab={setActiveTab} />;
      case "analytics":
        return (
          <AnalyticsView 
            interactions={interactions} 
            onAddTicket={handleAddTicket}
            onAnonymizeTicket={handleAnonymizeTicket}
            onForgetTicket={handleForgetTicket}
            onRefreshData={fetchData}
          />
        );
      case "products":
        return <ProductIntelligence interactions={interactions} />;
      case "integrations":
        return <IntegrationCenter onAddAuditLog={handleAddAuditLog} />;
      case "security":
        return <SecurityView auditLogs={auditLogs} onAddAuditLog={handleAddAuditLog} />;
      case "architecture":
        return <ArchitectureView />;
      default:
        return <DashboardView interactions={interactions} onNavigateToTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900">
      
      {/* Premium Header Topbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 px-8 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-display font-extrabold text-sm tracking-tighter">
            PR
          </div>
          <div>
            <span className="font-extrabold text-base text-slate-900 tracking-tight block font-display">
              PainRadar <span className="text-indigo-600">AI</span>
            </span>
            <span className="text-[9px] text-slate-400 font-mono font-bold block uppercase tracking-wider">
              Enterprise Suite • v1.1
            </span>
          </div>
        </div>

        {/* Info Indicators */}
        <div className="flex items-center space-x-4 text-xs">
          <div className="hidden md:flex items-center space-x-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 font-mono text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span>Gemini Flash Active</span>
          </div>

          <div className="hidden lg:flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-lg text-indigo-700 font-medium">
            <ShieldCheck className="w-4 h-4 text-indigo-500" />
            <span>PII Anonymization Armed</span>
          </div>

          <button 
            onClick={fetchData}
            className="p-2 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-lg transition-colors border border-slate-200"
            title="Refresh active store metrics"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main SaaS Layout with Left Sidebar */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-5 space-y-4 flex-shrink-0">
          <div>
            <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
              Intelligence Center
            </div>

            <nav className="space-y-1 mt-2">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                  activeTab === "dashboard"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>SaaS Radar Dashboard</span>
              </button>

              <button
                onClick={() => setActiveTab("analytics")}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                  activeTab === "analytics"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>AI Feeds & Reports</span>
              </button>

              <button
                onClick={() => setActiveTab("products")}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                  activeTab === "products"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Package className="w-4 h-4" />
                <span>Product Intelligence</span>
              </button>
            </nav>
          </div>

          <div className="border-t border-slate-200"></div>

          <div>
            <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
              System & Security
            </div>

            <nav className="space-y-1 mt-2">
              <button
                onClick={() => setActiveTab("integrations")}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                  activeTab === "integrations"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>Shopify Integrations</span>
              </button>

              <button
                onClick={() => setActiveTab("security")}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                  activeTab === "security"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>GDPR & Privacy Hub</span>
              </button>

              <button
                onClick={() => setActiveTab("architecture")}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer text-left ${
                  activeTab === "architecture"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Workflow className="w-4 h-4" />
                <span>Cloud Infrastructure</span>
              </button>
            </nav>
          </div>

          {/* Connected Shopify Shop card summary */}
          <div className="pt-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-mono">Active Workspace</span>
              <strong className="text-xs text-slate-900 block truncate font-semibold">aerosha-shade.myshopify.com</strong>
              <div className="flex items-center space-x-1.5 text-[10px] text-emerald-600 font-semibold pt-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span>Webhooks Synced</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Tab View Container */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-3.5">
              <RefreshCw className="w-10 h-10 text-indigo-500 animate-spin" />
              <p className="text-sm font-medium text-slate-500">Retrieving Customer Pain Database...</p>
            </div>
          ) : errorMessage ? (
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 text-center max-w-lg mx-auto space-y-3">
              <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
              <h4 className="text-base font-bold text-slate-900">Database connection offline</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{errorMessage}</p>
              <button 
                onClick={fetchData}
                className="bg-slate-900 text-white text-xs font-bold py-2 px-4 rounded hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reconnect Core Server
              </button>
            </div>
          ) : (
            renderActiveTab()
          )}
        </main>

      </div>
      
      {/* Footer Status Indicators */}
      <footer className="bg-white border-t border-slate-200 px-8 py-3 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 shrink-0">
        <div className="flex items-center space-x-2">
          <span>&copy; 2026 Customer Pain Radar Enterprises. All Rights Reserved.</span>
          <span>•</span>
          <span className="font-semibold text-slate-500">Security Approved</span>
        </div>
        <div className="flex items-center space-x-4 mt-2 sm:mt-0 font-mono">
          <span>Region: US-East-1</span>
          <span>|</span>
          <span>DB Cluster: Operational</span>
        </div>
      </footer>

    </div>
  );
}
