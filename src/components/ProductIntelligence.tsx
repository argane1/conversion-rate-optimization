import React, { useState } from "react";
import { CustomerInteraction } from "../types";
import { 
  Package, 
  ThumbsUp, 
  AlertTriangle, 
  TrendingUp, 
  Sparkles, 
  Star, 
  ShieldCheck, 
  Wrench, 
  ArrowUpRight 
} from "lucide-react";

interface ProductIntelligenceProps {
  interactions: CustomerInteraction[];
}

export default function ProductIntelligence({ interactions }: ProductIntelligenceProps) {
  const [selectedProduct, setSelectedProduct] = useState("AeroShade Pro Sunglasses");

  // Define catalog items with metadata
  const catalogItems = [
    {
      id: "prod_001",
      name: "AeroShade Pro Sunglasses",
      sku: "AS-PRO-SUN",
      price: "$150.00 USD",
      category: "Eyewear",
      description: "Our premium polarized sunglasses featuring composite materials and high-durability impact resistance."
    },
    {
      id: "prod_002",
      name: "AeroShade Horizon Lens",
      sku: "AS-HOR-LENS",
      price: "$85.00 USD",
      category: "Accessories",
      description: "Reflective and polarized scratch-resistant lens swaps suitable for dynamic outdoor sports environments."
    },
    {
      id: "prod_003",
      name: "AeroShade Active Band",
      sku: "AS-ACT-BAND",
      price: "$49.00 USD",
      category: "Bands",
      description: "Breathable and fully flexible silicone active athletic wrist band for integrated smartwatch mounts."
    }
  ];

  // Calculate stats for a given product
  const getProductStats = (productName: string) => {
    const matchedTickets = interactions.filter(item => item.productName === productName);
    const totalCount = matchedTickets.length;
    
    const avgSentiment = totalCount > 0
      ? Math.round(matchedTickets.reduce((sum, item) => sum + item.sentimentScore, 0) / totalCount)
      : 80; // Default high if no tickets

    const reviews = matchedTickets.filter(t => t.source === "review");
    const avgRating = reviews.length > 0
      ? (reviews.reduce((sum, item) => sum + (item.rating || 5), 0) / reviews.length).toFixed(1)
      : "4.5"; // default benchmark

    const productPainPoints = matchedTickets.reduce((acc: string[], item) => {
      if (item.painPoints) acc.push(...item.painPoints);
      return acc;
    }, []);

    const occurrences: Record<string, number> = {};
    productPainPoints.forEach(p => {
      occurrences[p] = (occurrences[p] || 0) + 1;
    });

    const sortedPains = Object.entries(occurrences)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return {
      totalCount,
      avgSentiment,
      avgRating,
      sortedPains,
      rawTickets: matchedTickets
    };
  };

  // Get AI recommendations based on product name
  const getProductAIRecommendations = (productName: string) => {
    switch (productName) {
      case "AeroShade Pro Sunglasses":
        return {
          vulnerability: "Mechanical stress fatigue detected on the arm hinge brackets.",
          recommends: "Modify the composite alloy mixture in production batch V3 to raise shear strength. Add double-reinforced springs.",
          impact: "Decreases product quality complaint volumes by an estimated 42%.",
          urgency: "HIGH"
        };
      case "AeroShade Horizon Lens":
        return {
          vulnerability: "Customs customs clearance friction in international logistics hubs, and surface scratch vulnerabilities.",
          recommends: "Switch to premium scratch-safe protective sleeves in storage wrap. Open secondary distribution facility inside the EU.",
          impact: "Clears transit bottlenecks and eliminates scratch-upon-delivery chargeback risks.",
          urgency: "MEDIUM"
        };
      case "AeroShade Active Band":
        return {
          vulnerability: "E-commerce digital sizing guides mismatch with wrist fit diameters.",
          recommends: "Publish interactive, scale-to-fit digital ruler on the Shopify checkout page. Offer unified wrist wrap metrics.",
          impact: "Reduces size-related returns by 60% and eliminates sizing shipping friction.",
          urgency: "MEDIUM"
        };
      default:
        return {
          vulnerability: "General customer sentiment noise.",
          recommends: "Establish routine product performance quality checks.",
          impact: "Increases standard customer retention levels.",
          urgency: "LOW"
        };
    }
  };

  const activeStats = getProductStats(selectedProduct);
  const activeAI = getProductAIRecommendations(selectedProduct);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
      
      {/* Catalog Directory (5 cols on desktop) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <h4 className="text-base font-bold text-slate-900 mb-1 font-display">E-commerce Catalog Directory</h4>
          <p className="text-xs text-slate-400">Select an active item to inspect sentiment health logs and defect indicators.</p>
        </div>

        <div className="space-y-3">
          {catalogItems.map(item => {
            const stats = getProductStats(item.name);
            const isSelected = selectedProduct === item.name;

            return (
              <div
                key={item.id}
                onClick={() => setSelectedProduct(item.name)}
                className={`p-5 rounded-2xl border cursor-pointer text-left transition-all hover:bg-slate-50 duration-300 ${
                  isSelected 
                    ? "bg-slate-900 border-slate-950 text-white shadow-lg transform -translate-y-0.5" 
                    : "bg-white border-slate-200 text-slate-800"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase ${
                      isSelected ? "bg-slate-800 text-indigo-300" : "bg-slate-100 text-slate-500"
                    }`}>
                      SKU: {item.sku}
                    </span>
                    <h5 className="font-extrabold text-sm tracking-tight mt-2.5 font-display">{item.name}</h5>
                    <p className={`text-[11px] mt-1 font-medium ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                      {item.price} • {item.category}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className={`inline-flex items-center text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      stats.avgSentiment < 25 ? 'bg-rose-500 text-white' :
                      stats.avgSentiment < 50 ? 'bg-amber-500 text-white' : 'bg-emerald-500 text-white'
                    }`}>
                      {stats.avgSentiment}/100
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-1 font-mono font-bold">
                      {stats.totalCount} logs
                    </span>
                  </div>
                </div>

                <p className={`text-[11px] mt-3 line-clamp-2 italic ${isSelected ? "text-slate-400" : "text-slate-500"}`}>
                  "{item.description}"
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Analytics Detail Board (7 cols on desktop) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Sentiment Overview Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h4 className="text-lg font-bold text-slate-900 font-display">{selectedProduct}</h4>
              <p className="text-xs text-slate-400">Detailed AI product inspection logs & structural failures</p>
            </div>
            <div className="flex items-center space-x-1.5 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-extrabold text-amber-800">{activeStats.avgRating} rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="p-4.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-mono">Monitored Tickets</span>
              <span className="text-2xl font-extrabold text-slate-800 font-display mt-1 block">{activeStats.totalCount} active</span>
            </div>

            <div className="p-4.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-mono">Product Happiness</span>
              <div className="flex items-center space-x-1.5 mt-1">
                <span className={`text-2xl font-extrabold ${
                  activeStats.avgSentiment < 30 ? "text-rose-600" :
                  activeStats.avgSentiment < 60 ? "text-amber-500" : "text-emerald-500"
                }`}>
                  {activeStats.avgSentiment}/100
                </span>
                <span className="text-[10px] text-slate-400 font-mono font-bold">Index</span>
              </div>
            </div>

            <div className="p-4.5 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider font-mono">Failure Recurrence</span>
              <span className="text-sm font-extrabold text-rose-600 block mt-2 font-display">
                {activeStats.sortedPains.length > 0 ? `${activeStats.sortedPains[0].count} reports` : "0 reports"}
              </span>
            </div>

          </div>

          {/* Recurrent Failures Block */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Identified Failure Modes</span>
            {activeStats.sortedPains.length === 0 ? (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500">
                Excellent! No operational failure modes currently detected.
              </div>
            ) : (
              <div className="space-y-2">
                {activeStats.sortedPains.map((p, i) => (
                  <div key={i} className="flex justify-between items-center text-xs bg-rose-50/25 text-rose-950 border border-rose-100 p-3 rounded-xl">
                    <span className="font-bold flex items-center space-x-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                      <span>{p.name}</span>
                    </span>
                    <span className="font-bold bg-rose-100 text-rose-700 px-2.5 py-0.5 rounded-full font-mono">
                      {p.count} mentions
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* AI Recommendations - Founder Blueprint */}
        <div className="bg-[#0F172A] text-white rounded-2xl p-6 shadow-md space-y-5 border border-slate-800">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            <h4 className="text-base font-bold font-display">AI Product Engineering Blueprint</h4>
          </div>
          
          <div className="space-y-4 text-xs">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Vulnerability Diagnosis</span>
              <p className="text-slate-300 leading-relaxed font-sans">{activeAI.vulnerability}</p>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Manufacturing Remedy</span>
              <p className="text-indigo-200 leading-relaxed bg-slate-900 text-[11px] p-3 rounded-xl border border-slate-800 font-mono font-semibold">
                {activeAI.recommends}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Estimated Impact</span>
                <span className="font-bold text-slate-200 text-xs">{activeAI.impact}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Urgency Priority</span>
                <span className={`inline-flex items-center font-bold font-mono px-2.5 py-0.5 rounded-full text-[10px] ${
                  activeAI.urgency === "HIGH" ? "bg-rose-500 text-white animate-pulse" : "bg-amber-500 text-white"
                }`}>
                  {activeAI.urgency} PRIORITY
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Raw Text Logs */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h4 className="text-sm font-bold text-slate-900 mb-3 font-display">Live Feed Inspect (Filtered Product: {selectedProduct})</h4>
          <div className="space-y-2.5 max-h-48 overflow-y-auto">
            {activeStats.rawTickets.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No tickets or feedback active for this product.</p>
            ) : (
              activeStats.rawTickets.map(t => (
                <div key={t.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 font-bold">
                    <span>ID: {t.id} • {t.customerName}</span>
                    <span className="font-bold">Sentiment: {t.sentimentScore}/100</span>
                  </div>
                  <p className="text-slate-600 italic">"{t.text}"</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
