import React, { useState } from "react";
import { 
  CustomerInteraction 
} from "../types";
import { 
  Search, 
  Filter, 
  MessageSquare, 
  Mail, 
  FileText, 
  ShieldCheck, 
  UserCheck, 
  Sparkles, 
  Trash2, 
  RefreshCw, 
  AlertCircle, 
  ArrowRight,
  ThumbsDown,
  ThumbsUp,
  TrendingUp,
  DollarSign,
  Download,
  Check
} from "lucide-react";

interface AnalyticsViewProps {
  interactions: CustomerInteraction[];
  onAddTicket: (text: string, details: Partial<CustomerInteraction>) => Promise<any>;
  onAnonymizeTicket: (id: string) => Promise<any>;
  onForgetTicket: (id: string, email: string) => Promise<any>;
  onRefreshData: () => void;
}

export default function AnalyticsView({ 
  interactions, 
  onAddTicket, 
  onAnonymizeTicket, 
  onForgetTicket,
  onRefreshData 
}: AnalyticsViewProps) {
  
  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSource, setSelectedSource] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSentiment, setSelectedSentiment] = useState<string>("All"); // Happy (>60), Neutral (40-60), Unhappy (<40)
  
  // Active selected interaction for Detail view
  const [selectedId, setSelectedId] = useState<string>(interactions[0]?.id || "");
  const selectedItem = interactions.find(item => item.id === selectedId);

  // New ticket input state
  const [newTicketText, setNewTicketText] = useState("");
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerEmail, setNewCustomerEmail] = useState("");
  const [newTicketSource, setNewTicketSource] = useState<CustomerInteraction["source"]>("support_ticket");
  const [newTicketProduct, setNewTicketProduct] = useState("AeroShade Pro Sunglasses");
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);
  const [ticketSuccessMsg, setTicketSuccessMsg] = useState("");

  // Executive AI Report generator state
  const [reportTemplate, setReportTemplate] = useState("shipping");
  const [customReportPrompt, setCustomReportPrompt] = useState(
    "Analyze the most common shipping complaints and estimate our current refund exposure. Suggest immediate resolutions."
  );
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [generatedReportText, setGeneratedReportText] = useState("");
  const [reportError, setReportError] = useState("");

  // Filter interaction array
  const filteredInteractions = interactions.filter(item => {
    const matchesSearch = 
      item.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.orderId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSource = selectedSource === "All" || item.source === selectedSource;
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    
    let matchesSentiment = true;
    if (selectedSentiment === "Happy") matchesSentiment = item.sentimentScore >= 60;
    else if (selectedSentiment === "Neutral") matchesSentiment = item.sentimentScore >= 40 && item.sentimentScore < 60;
    else if (selectedSentiment === "Unhappy") matchesSentiment = item.sentimentScore < 40;

    return matchesSearch && matchesSource && matchesCategory && matchesSentiment;
  });

  // Source Icon resolver
  const renderSourceIcon = (source: string) => {
    switch (source) {
      case "review":
        return <ThumbsDown className="w-4 h-4 text-amber-500" />;
      case "support_ticket":
        return <MessageSquare className="w-4 h-4 text-indigo-500" />;
      case "email":
        return <Mail className="w-4 h-4 text-emerald-500" />;
      case "social_comment":
        return <FileText className="w-4 h-4 text-purple-500" />;
      default:
        return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  // Label Formatter
  const formatSourceName = (source: string) => {
    return source.toUpperCase().replace("_", " ");
  };

  // Submit interaction handler
  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketText.trim()) return;

    setIsSubmittingTicket(true);
    setTicketSuccessMsg("");
    try {
      const res = await onAddTicket(newTicketText, {
        customerName: newCustomerName || "Jane Doe",
        customerEmail: newCustomerEmail || "jane.doe@gmail.com",
        source: newTicketSource,
        productName: newTicketProduct,
        rating: newTicketSource === "review" ? 1 : undefined
      });
      
      setTicketSuccessMsg("Ticket successfully queued and analyzed via Gemini Agent!");
      setNewTicketText("");
      setNewCustomerName("");
      setNewCustomerEmail("");
      
      // Select the new ticket automatically
      if (res && res.interaction) {
        setSelectedId(res.interaction.id);
      }
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsSubmittingTicket(false);
    }
  };

  // Trigger GDPR Deletion (Right to be Forgotten)
  const handleForget = async (id: string, email: string) => {
    if (window.confirm(`GDPR Enforcement Warning:\nAre you sure you want to permanently purge all PII and transactional records for ${email}? This action is irreversible.`)) {
      try {
        await onForgetTicket(id, email);
        alert("GDPR Right to be Forgotten executed. Interaction completely expunged.");
        onRefreshData();
        // Select next available
        const remaining = interactions.filter(i => i.id !== id);
        if (remaining.length > 0) setSelectedId(remaining[0].id);
      } catch (err) {
        alert("Purge failed.");
      }
    }
  };

  // Trigger GDPR Anonymize
  const handleAnonymize = async (id: string) => {
    if (window.confirm("Apply GDPR Article 25 Anonymization Mask? Email, name, phone, and specific identifiers will be overwritten with cryptographic mask tokens.")) {
      try {
        await onAnonymizeTicket(id);
        alert("PII values anonymized successfully.");
        onRefreshData();
      } catch (err) {
        alert("Anonymization failed.");
      }
    }
  };

  // Generate Executive AI Report
  const triggerGenerateReport = async () => {
    setIsGeneratingReport(true);
    setGeneratedReportText("");
    setReportError("");

    let finalPrompt = customReportPrompt;
    if (reportTemplate === "shipping") {
      finalPrompt = "Find all shipping complaints. Estimate delivery bottlenecks and refund liabilities. Give recommendations.";
    } else if (reportTemplate === "refund") {
      finalPrompt = "Analyze refund causes and identify sizing chart flaws. Provide a resolution script and business impact.";
    } else if (reportTemplate === "defects") {
      finalPrompt = "Audit product defects, like hinges snapping or scratches. Suggest warehouse quality checks and supplier remedies.";
    }

    try {
      const res = await fetch("/api/gemini/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: finalPrompt, template: reportTemplate })
      });
      const data = await res.json();
      if (data.success) {
        setGeneratedReportText(data.report);
      } else {
        setReportError(data.error || "An error occurred");
      }
    } catch (err: any) {
      setReportError("Could not connect to report engine: " + err.message);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* LEFT PANEL: Filters and Customer Feed Grid (7 Cols on desktop) */}
      <div className="lg:col-span-7 space-y-4">
        
        {/* Search and Filters Header */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl">
            <Search className="w-5 h-5 text-slate-400" />
            <input 
              type="text"
              placeholder="Search by customer name, order ID, keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full text-slate-700 font-medium"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            
            {/* Source Select */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Channel Source</label>
              <select 
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2 font-semibold text-slate-600 outline-none transition-all focus:border-indigo-500"
              >
                <option value="All">All Channels</option>
                <option value="review">Reviews</option>
                <option value="support_ticket">Tickets</option>
                <option value="email">Emails</option>
                <option value="social_comment">Socials</option>
              </select>
            </div>

            {/* Category Select */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Category Pain</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2 font-semibold text-slate-600 outline-none transition-all focus:border-indigo-500"
              >
                <option value="All">All Categories</option>
                <option value="Product Quality">Product Quality</option>
                <option value="Shipping & Delivery">Shipping & Delivery</option>
                <option value="Refunds & Billing">Refunds & Billing</option>
                <option value="Customer Service">Customer Service</option>
                <option value="Sizing & Fit">Sizing & Fit</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Sentiment Filter */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Sentiment Filter</label>
              <select 
                value={selectedSentiment}
                onChange={(e) => setSelectedSentiment(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2 font-semibold text-slate-600 outline-none transition-all focus:border-indigo-500"
              >
                <option value="All">All Sentiment</option>
                <option value="Happy">Happy (Score &ge; 60)</option>
                <option value="Neutral">Neutral (40 - 60)</option>
                <option value="Unhappy">Unhappy (&lt; 40)</option>
              </select>
            </div>

          </div>
        </div>

        {/* Interaction Stream List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 font-display">
              Customer Intelligence Stream ({filteredInteractions.length} items matched)
            </h4>
            <span className="text-[10px] font-mono bg-slate-200 text-slate-600 px-2.5 py-1 rounded-full font-semibold">
              Shopify Synchronized
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[480px] overflow-y-auto">
            {filteredInteractions.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-55 text-slate-400" />
                <p className="text-sm font-medium">No e-commerce interactions match your filter options.</p>
              </div>
            ) : (
              filteredInteractions.map(item => (
                <div 
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`p-5 text-left cursor-pointer hover:bg-slate-50 transition-all ${
                    selectedId === item.id ? 'bg-indigo-50/50 border-l-4 border-indigo-600' : 'border-l-4 border-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-slate-900">
                          {item.customerName}
                        </span>
                        {item.anonymized && (
                          <span className="inline-flex items-center bg-emerald-50 text-emerald-700 text-[9px] font-bold px-2 py-0.5 rounded-full border border-emerald-150">
                            <ShieldCheck className="w-2.5 h-2.5 mr-0.5" /> GDPR MASKED
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono font-bold">
                        Order {item.orderId} • {item.productName}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      {renderSourceIcon(item.source)}
                      <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                        {formatSourceName(item.source)}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mt-2.5 leading-relaxed font-sans">
                    "{item.text}"
                  </p>

                  <div className="mt-3.5 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        item.sentimentScore < 30 ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                        item.sentimentScore < 60 ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                        'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        Happiness: {item.sentimentScore}/100
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-0.5 rounded-full font-mono font-bold">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>        {/* AI REPORT CREATOR WORKBENCH */}
        <div className="bg-[#0F172A] text-white rounded-2xl p-6 shadow-xl border border-slate-800">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            <h4 className="text-base font-bold font-display">Executive AI Report Generator</h4>
          </div>
          <p className="text-xs text-slate-300 mb-5 leading-relaxed">
            Generate complex markdown intelligence briefs on shipping delays, return leakage, or customer double billing directly from the database using Gemini.
          </p>

          <div className="space-y-4 text-slate-900">
            {/* Template Selector */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">Select Analysis Template</label>
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => {
                    setReportTemplate("shipping");
                    setCustomReportPrompt("Find all shipping complaints. Estimate delivery bottlenecks and refund liabilities. Give recommendations.");
                  }}
                  className={`text-xs px-2.5 py-2 rounded-xl font-bold border text-center transition-all ${
                    reportTemplate === "shipping" 
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-md" 
                      : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  🚚 Shipping
                </button>
                <button 
                  onClick={() => {
                    setReportTemplate("refund");
                    setCustomReportPrompt("Analyze refund causes and identify sizing chart flaws. Provide a resolution script and business impact.");
                  }}
                  className={`text-xs px-2.5 py-2 rounded-xl font-bold border text-center transition-all ${
                    reportTemplate === "refund" 
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-md" 
                      : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  💵 Refund
                </button>
                <button 
                  onClick={() => {
                    setReportTemplate("defects");
                    setCustomReportPrompt("Audit product defects, like hinges snapping or scratches. Suggest warehouse quality checks and supplier remedies.");
                  }}
                  className={`text-xs px-2.5 py-2 rounded-xl font-bold border text-center transition-all ${
                    reportTemplate === "defects" 
                      ? "bg-indigo-600 text-white border-indigo-500 shadow-md" 
                      : "bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  🛠️ Defects
                </button>
              </div>
            </div>

            {/* Custom text area for prompting */}
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 font-mono">AI Prompt Instruction</label>
              <textarea 
                rows={3}
                value={customReportPrompt}
                onChange={(e) => {
                  setReportTemplate("custom");
                  setCustomReportPrompt(e.target.value);
                }}
                className="w-full text-xs bg-slate-950 text-slate-100 border border-slate-800 rounded-xl p-3 focus:border-indigo-500 outline-none transition-all font-sans"
                placeholder="Instruct the customer intelligence agent..."
              />
            </div>

            {/* Trigger Button */}
            <div className="flex justify-end pt-1">
              <button
                onClick={triggerGenerateReport}
                disabled={isGeneratingReport}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 cursor-pointer transition-all"
              >
                {isGeneratingReport ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Gemini Core Modeling...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>Compile Intelligence Report</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Render Result Report */}
          {generatedReportText && (
            <div className="mt-5 p-4 bg-slate-950 text-slate-200 border border-slate-800 rounded-xl text-left text-xs space-y-3 font-sans max-h-96 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="font-bold text-[10px] text-indigo-400 uppercase tracking-wider font-mono">
                  📊 Real-Time Report Complete
                </span>
                <button 
                  onClick={() => {
                    const blob = new Blob([generatedReportText], { type: "text/markdown" });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `customer-pain-radar-report.md`;
                    a.click();
                  }}
                  className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded transition-all"
                  title="Download Markdown Report"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="prose prose-sm prose-invert max-w-none text-slate-300 whitespace-pre-line leading-relaxed">
                {generatedReportText}
              </div>
            </div>
          )}

          {reportError && (
            <div className="mt-4 p-3 bg-rose-950/50 text-rose-300 border border-rose-900 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{reportError}</span>
            </div>
          )}

        </div>

      </div>

      {/* RIGHT PANEL: Intelligence Detail Panel & Quick Actions (5 Cols on desktop) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Selected Customer Feedback Details Drawer */}
        {selectedItem ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5 text-left">
            <div className="border-b border-slate-200 pb-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full uppercase">
                  ID: {selectedItem.id}
                </span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase ${
                  selectedItem.status === "resolved" ? "bg-emerald-100 text-emerald-800" :
                  selectedItem.status === "escalated" ? "bg-rose-100 text-rose-800" : "bg-blue-100 text-blue-800"
                }`}>
                  {selectedItem.status}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 font-display tracking-tight mt-3">
                {selectedItem.customerName}
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                {selectedItem.customerEmail} • {selectedItem.customerPhone}
              </p>
            </div>

            {/* PII Mask Status Banner */}
            <div className={`p-3 rounded-xl border text-[11px] flex items-center justify-between ${
              selectedItem.anonymized 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                : 'bg-rose-50 text-rose-700 border-rose-100'
            }`}>
              <span className="font-bold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                <span>PII PROTECTION: {selectedItem.anonymized ? "Fully Masked" : "Raw Data Exposed"}</span>
              </span>
              {!selectedItem.anonymized && (
                <button
                  onClick={() => handleAnonymize(selectedItem.id)}
                  className="bg-white hover:bg-rose-100/50 text-rose-700 px-2.5 py-1 rounded-xl border border-rose-200 text-[10px] font-extrabold font-mono transition-colors cursor-pointer shadow-xs"
                >
                  Anonymize (GDPR)
                </button>
              )}
            </div>

            {/* Customer Raw Text Block */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Raw Customer Text Feedback</label>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 italic text-xs text-slate-700 leading-relaxed max-h-36 overflow-y-auto">
                "{selectedItem.text}"
              </div>
            </div>

            {/* AI Diagnostics Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-mono">Estimated Revenue Risk</span>
                <span className="text-lg font-extrabold text-rose-600 font-sans">${selectedItem.revenueRiskUsd} USD</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
                <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-mono">Classified Category</span>
                <span className="text-xs font-extrabold text-slate-800 truncate block mt-1">{selectedItem.category}</span>
              </div>
            </div>

            {/* Emotional Signal Gauge */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Customer Emotion Classification</span>
              <div className="flex items-center space-x-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-full text-white`} style={{ 
                  backgroundColor: selectedItem.emotion === "Angry" ? "#DC2626" : 
                                   selectedItem.emotion === "Frustrated" ? "#EA580C" :
                                   selectedItem.emotion === "Disappointed" ? "#F59E0B" :
                                   selectedItem.emotion === "Neutral" ? "#6B7280" : "#10B981"
                }}>
                  {selectedItem.emotion || "Neutral"}
                </span>
                <span className="text-xs text-slate-500 font-mono font-semibold">
                  Derived from Sentiment Level ({selectedItem.sentimentScore}/100)
                </span>
              </div>
            </div>

            {/* List of Pain Points */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Key Pinpointed Pain Points</span>
              <ul className="space-y-1">
                {selectedItem.painPoints?.map((pt, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start space-x-1.5">
                    <span className="text-rose-500 font-bold mt-0.5">•</span>
                    <span className="font-semibold">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recommended Action Script */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Automated AI Response & Action Script</span>
              <div className="bg-indigo-50/30 p-3.5 rounded-xl border border-indigo-100 text-xs text-indigo-900 leading-relaxed font-mono">
                💡 <strong>Immediate Strategy:</strong> {selectedItem.actionPlan}
              </div>
            </div>

            {/* GDPR Security Actions */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={() => handleForget(selectedItem.id, selectedItem.customerEmail)}
                className="bg-white hover:bg-rose-50 text-rose-600 border border-rose-100 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
                title="Permanently erase all user records across databases under GDPR Art. 17"
              >
                <Trash2 className="w-4 h-4" />
                <span>Right to be Forgotten</span>
              </button>

              <button
                onClick={() => {
                  selectedItem.status = "resolved";
                  onRefreshData();
                  alert("Ticket status updated to Resolved in memory!");
                }}
                className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Mark Resolved</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center text-slate-400">
            <AlertCircle className="w-10 h-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-medium">Select an interaction from the stream to view deep customer analytics.</p>
          </div>
        )}

        {/* FEED RAW TEXT MANUAL INTAKE (Submit reviews or ticket) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm text-left">
          <div className="flex items-center space-x-1.5 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <h4 className="text-sm font-bold text-slate-900 font-display">Live AI Feed Intake Sandbox</h4>
          </div>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            Test the pipeline! Type a raw customer support ticket, review, or social comment below to execute the multi-agent AI routing and sentiment classification live.
          </p>

          <form onSubmit={handleCreateTicket} className="space-y-4 text-slate-700">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Customer Profile (Optional)</label>
              <div className="grid grid-cols-2 gap-2">
                <input 
                  type="text"
                  placeholder="Alex Mercer"
                  value={newCustomerName}
                  onChange={(e) => setNewCustomerName(e.target.value)}
                  className="text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 outline-none w-full transition-all font-semibold text-slate-800"
                />
                <input 
                  type="email"
                  placeholder="alex@gmail.com"
                  value={newCustomerEmail}
                  onChange={(e) => setNewCustomerEmail(e.target.value)}
                  className="text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 focus:border-indigo-500 outline-none w-full transition-all font-semibold text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Inbound Channel</label>
                <select 
                  value={newTicketSource}
                  onChange={(e) => setNewTicketSource(e.target.value as CustomerInteraction["source"])}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 outline-none font-bold transition-all focus:border-indigo-500"
                >
                  <option value="support_ticket">Support Ticket</option>
                  <option value="review">Store Review</option>
                  <option value="email">Direct Email</option>
                  <option value="social_comment">Social Media</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Involved Product</label>
                <select 
                  value={newTicketProduct}
                  onChange={(e) => setNewTicketProduct(e.target.value)}
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-700 outline-none font-bold transition-all focus:border-indigo-500"
                >
                  <option value="AeroShade Pro Sunglasses">AeroShade Pro Sunglasses</option>
                  <option value="AeroShade Horizon Lens">AeroShade Horizon Lens</option>
                  <option value="AeroShade Active Band">AeroShade Active Band</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Feedback/Complaint Text</label>
              <textarea 
                rows={4}
                required
                value={newTicketText}
                onChange={(e) => setNewTicketText(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 focus:border-indigo-500 outline-none text-slate-800 font-sans transition-all font-semibold"
                placeholder="Example: The shipping said 3 days but took 2 weeks! The frame polarized lenses are okay but the plastic hinge is starting to creak. Disappointed."
              />
            </div>

            {ticketSuccessMsg && (
              <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-100 text-xs flex items-center space-x-1.5 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>{ticketSuccessMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmittingTicket}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-750 text-white font-bold p-3 rounded-xl text-xs cursor-pointer flex items-center justify-center space-x-1.5 transition-all shadow-md"
            >
              {isSubmittingTicket ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>AI Parsing Feed & Classifying...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>Submit Feed to AI Router</span>
                </>
              )}
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
