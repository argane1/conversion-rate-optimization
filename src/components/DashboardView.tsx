import React from "react";
import { 
  CustomerInteraction 
} from "../types";
import { 
  TrendingUp, 
  AlertTriangle, 
  TrendingDown, 
  Flame, 
  CheckCircle, 
  Inbox, 
  HelpCircle,
  Package,
  Sparkles
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  Cell,
  PieChart,
  Pie,
  Legend
} from "recharts";

interface DashboardViewProps {
  interactions: CustomerInteraction[];
  onNavigateToTab: (tab: string) => void;
}

export default function DashboardView({ interactions, onNavigateToTab }: DashboardViewProps) {
  // Compute analytics
  const totalTickets = interactions.length;
  
  const avgHappiness = totalTickets > 0 
    ? Math.round(interactions.reduce((sum, item) => sum + item.sentimentScore, 0) / totalTickets)
    : 0;

  const totalRevenueRisk = interactions.reduce((sum, item) => {
    // Only calculate risk for unresolved/unread unhappy tickets (sentiment < 40)
    if (item.sentimentScore < 45 && item.status !== "resolved") {
      return sum + item.revenueRiskUsd;
    }
    return sum;
  }, 0);

  // Compute category breakdown
  const categoryCounts: Record<string, { count: number; risk: number; color: string }> = {
    "Product Quality": { count: 0, risk: 0, color: "#EF4444" }, // Red
    "Shipping & Delivery": { count: 0, risk: 0, color: "#F59E0B" }, // Amber
    "Refunds & Billing": { count: 0, risk: 0, color: "#3B82F6" }, // Blue
    "Customer Service": { count: 0, risk: 0, color: "#8B5CF6" }, // Purple
    "Sizing & Fit": { count: 0, risk: 0, color: "#10B981" }, // Emerald
    "Other": { count: 0, risk: 0, color: "#6B7280" } // Gray
  };

  interactions.forEach(item => {
    const cat = item.category || "Other";
    if (categoryCounts[cat]) {
      categoryCounts[cat].count += 1;
      categoryCounts[cat].risk += item.revenueRiskUsd;
    } else {
      categoryCounts["Other"].count += 1;
      categoryCounts["Other"].risk += item.revenueRiskUsd;
    }
  });

  const categoryChartData = Object.entries(categoryCounts)
    .map(([name, val]) => ({
      name,
      Count: val.count,
      "Revenue Risk ($)": val.risk,
      color: val.color
    }))
    .filter(item => item.Count > 0);

  // Compute emotion distribution
  const emotionCounts: Record<string, number> = {
    Angry: 0,
    Frustrated: 0,
    Disappointed: 0,
    Neutral: 0,
    Satisfied: 0
  };
  interactions.forEach(item => {
    if (item.emotion) {
      emotionCounts[item.emotion] = (emotionCounts[item.emotion] || 0) + 1;
    }
  });
  const emotionChartData = Object.entries(emotionCounts).map(([name, value]) => ({
    name,
    value
  })).filter(e => e.value > 0);

  const EMOTION_COLORS: Record<string, string> = {
    Angry: "#DC2626",        // Deep Red
    Frustrated: "#EA580C",   // Orange
    Disappointed: "#F59E0B", // Amber
    Neutral: "#9CA3AF",      // Gray
    Satisfied: "#10B981"     // Emerald
  };

  // Compute product problems list
  const productAggregates: Record<string, { count: number; avgSentiment: number; mainPainPoint: string }> = {};
  interactions.forEach(item => {
    if (item.productName && item.productName !== "N/A - GDPR Request") {
      if (!productAggregates[item.productName]) {
        productAggregates[item.productName] = { count: 0, avgSentiment: 0, mainPainPoint: "" };
      }
      productAggregates[item.productName].count += 1;
      productAggregates[item.productName].avgSentiment += item.sentimentScore;
      if (item.painPoints && item.painPoints.length > 0) {
        productAggregates[item.productName].mainPainPoint = item.painPoints[0];
      }
    }
  });

  const topProductIssues = Object.entries(productAggregates).map(([name, data]) => ({
    name,
    count: data.count,
    avgSentiment: Math.round(data.avgSentiment / data.count),
    mainPainPoint: data.mainPainPoint || "General dissatisfaction"
  })).sort((a, b) => b.count - a.count);

  // Hardcoded standard baseline comparison
  const lastWeekHappiness = 41;
  const isHappinessUp = avgHappiness >= lastWeekHappiness;

  return (
    <div className="space-y-6">
      {/* SaaS Executive Summary Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles className="w-48 h-48 text-indigo-400 animate-pulse" />
        </div>
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 rounded-full text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>AI Customer Intelligence Platform Live</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight font-display">
            E-commerce Customer Pain Radar
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
            SaaS engine analyzing customer interactions across reviews, Shopify transactions, emails, and comments. Instantly identifying delivery choke points, product defects, and payment friction with built-in PII protection.
          </p>
        </div>

        {/* High Level Quick KPI Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold">Store Connector</p>
            <p className="text-sm font-semibold text-emerald-400 flex items-center space-x-1.5 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Shopify Active</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold">Compliance Audit</p>
            <p className="text-sm font-semibold text-slate-200 mt-1">GDPR Active (Art.17/25)</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold">Total Monitored Streams</p>
            <p className="text-sm font-semibold text-slate-200 mt-1">{totalTickets} channels</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold">Security Status</p>
            <p className="text-sm font-semibold text-indigo-400 mt-1 font-mono">Tokens Encrypted</p>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Happiness Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-indigo-200 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Happiness Score</span>
            <div className={`p-2 rounded-xl ${isHappinessUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
              {isHappinessUp ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight">
              {avgHappiness}<span className="text-slate-400 text-lg font-normal">/100</span>
            </h3>
            <div className="flex items-center space-x-1 mt-2 text-xs text-slate-500">
              <span className={isHappinessUp ? 'text-emerald-600 font-semibold' : 'text-rose-600 font-semibold'}>
                {isHappinessUp ? `+${avgHappiness - lastWeekHappiness}%` : `${avgHappiness - lastWeekHappiness}%`}
              </span>
              <span>vs previous 7 days baseline (41/100)</span>
            </div>
          </div>
          {/* Progress bar represent */}
          <div className="mt-4 w-full bg-slate-100 rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-500" 
              style={{ 
                width: `${avgHappiness}%`,
                backgroundColor: avgHappiness > 50 ? '#10B981' : avgHappiness > 25 ? '#F59E0B' : '#EF4444'
              }}
            ></div>
          </div>
        </div>

        {/* Revenue-at-Risk Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-rose-200 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Revenue at Risk</span>
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
              <Flame className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight text-rose-600">
              ${totalRevenueRisk.toLocaleString()}<span className="text-slate-400 text-lg font-normal"> USD</span>
            </h3>
            <div className="flex items-center space-x-1 mt-2 text-xs text-slate-500">
              <span className="text-rose-600 font-semibold">Critical Priority</span>
              <span>Potential churn & chargeback leakage</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-slate-400 bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center space-x-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
            <span className="truncate">Active complaints regarding billing and hinges.</span>
          </div>
        </div>

        {/* Opportunity Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-indigo-200 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Resolutions & Ops</span>
            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-4xl font-extrabold text-slate-900 font-display tracking-tight">
              {Math.round((interactions.filter(t => t.status === "resolved").length / totalTickets) * 100)}%
            </h3>
            <div className="flex items-center space-x-1 mt-2 text-xs text-slate-500">
              <span className="text-indigo-600 font-semibold">
                {interactions.filter(t => t.status === "resolved").length} / {totalTickets} Resolved
              </span>
              <span>Action plan generated for all cards</span>
            </div>
          </div>
          <button 
            onClick={() => onNavigateToTab("security")}
            className="mt-4 text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 py-2 px-3 rounded-xl font-bold transition-all flex items-center justify-between border border-indigo-100"
          >
            <span>Run GDPR Data Purge Audit</span>
            <span className="font-mono text-[10px]">GDPR Hub →</span>
          </button>
        </div>

      </div>

      {/* Analytics Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Pain categories chart - 2 cols width on desktop */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">Customer Pain Distribution</h4>
              <p className="text-xs text-slate-400">Total volume and revenue risk indexed by ticket category</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
              Recharts Data Live
            </span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryChartData}
                margin={{ top: 20, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis yAxisId="left" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" stroke="#EF4444" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0F172A", color: "#FFFFFF", borderRadius: "12px", border: "none" }}
                  itemStyle={{ color: "#E2E8F0" }}
                />
                <Legend verticalAlign="top" height={36} />
                <Bar yAxisId="left" dataKey="Count" fill="#4F46E5" radius={[4, 4, 0, 0]}>
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
                <Bar yAxisId="right" dataKey="Revenue Risk ($)" fill="#F43F5E" radius={[4, 4, 0, 0]} opacity={0.65} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Emotion Distribution Pie Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">Customer Emotions</h4>
              <p className="text-xs text-slate-400">Emotional state classification from reviews & support</p>
            </div>
          </div>
          <div className="h-56 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emotionChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {emotionChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={EMOTION_COLORS[entry.name] || "#CBD5E1"} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute text-center">
              <span className="block text-3xl font-extrabold text-slate-800 font-display">
                {interactions.filter(i => ["Angry", "Frustrated"].includes(i.emotion)).length}
              </span>
              <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">High Distress</span>
            </div>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            {Object.entries(EMOTION_COLORS).map(([name, color]) => {
              const count = interactions.filter(i => i.emotion === name).length;
              if (count === 0) return null;
              return (
                <div key={name} className="flex flex-col items-center p-1.5 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }}></span>
                    <span className="text-[10px] text-slate-600 font-bold">{name}</span>
                  </div>
                  <span className="text-xs font-bold text-slate-800 mt-0.5">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom Row - Product Intelligence Highlights and Main Pain Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Product Pain Points list */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">E-commerce Product Pain Points</h4>
              <p className="text-xs text-slate-400">Defect classification indexed from customer comments</p>
            </div>
            <button 
              onClick={() => onNavigateToTab("products")}
              className="text-xs text-indigo-600 font-bold hover:underline"
            >
              All Products →
            </button>
          </div>
          
          <div className="space-y-3.5">
            {topProductIssues.slice(0, 3).map((prod, index) => (
              <div key={index} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm text-slate-800 flex items-center space-x-1.5">
                    <Package className="w-4 h-4 text-slate-400" />
                    <span>{prod.name}</span>
                  </span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                    prod.avgSentiment < 20 ? 'bg-rose-100 text-rose-700' : 
                    prod.avgSentiment < 40 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    Score: {prod.avgSentiment}/100
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center space-x-1 text-slate-600">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                    <span className="font-semibold">Primary Defect: "{prod.mainPainPoint}"</span>
                  </div>
                  <span className="font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                    {prod.count} mentions
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Priority Board */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">Urgent AI Recommended Actions</h4>
              <p className="text-xs text-slate-400">Real-time suggested recovery plans from distress signals</p>
            </div>
            <span className="text-xs font-semibold text-rose-600 animate-pulse flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-rose-600 rounded-full"></span>
              <span>Action Queue</span>
            </span>
          </div>

          <div className="space-y-3">
            {interactions.filter(item => item.sentimentScore < 30).slice(0, 3).map((item, index) => (
              <div key={index} className="p-3.5 rounded-xl border border-rose-100 bg-rose-50/20 text-xs flex justify-between items-start space-x-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900">{item.customerName}</span>
                    <span className="text-slate-400">•</span>
                    <span className="text-rose-600 font-bold">{item.category}</span>
                  </div>
                  <p className="text-slate-600 italic max-w-md truncate">"{item.text}"</p>
                  <p className="text-slate-800 font-mono text-[11px] bg-white p-2 rounded-xl border border-slate-200 mt-1.5">
                    ⚡ <strong>Action plan:</strong> {item.actionPlan}
                  </p>
                </div>
                <button 
                  onClick={() => onNavigateToTab("analytics")}
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-2.5 py-1 rounded-lg font-bold text-[11px] flex-shrink-0 transition-colors shadow-xs"
                >
                  Respond
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
