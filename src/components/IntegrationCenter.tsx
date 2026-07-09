import React, { useState } from "react";
import { 
  CheckCircle, 
  RefreshCw, 
  Lock, 
  ExternalLink, 
  ShieldCheck, 
  Zap, 
  HelpCircle,
  FileText,
  AlertCircle
} from "lucide-react";

interface IntegrationCenterProps {
  onAddAuditLog: (action: string, details: string, category: string, status: string) => void;
}

export default function IntegrationCenter({ onAddAuditLog }: IntegrationCenterProps) {
  // Connection states
  const [shopifyDomain, setShopifyDomain] = useState("aerosha-shade.myshopify.com");
  const [isConnected, setIsConnected] = useState(true); // Pre-connected as requested
  const [isConnecting, setIsConnecting] = useState(false);
  const [oauthStep, setOauthStep] = useState(0);

  // Webhook states
  const [webhooks, setWebhooks] = useState([
    { id: "wh_01", topic: "orders/create", active: true, desc: "Triggers when a new order is received to populate customer radar profiles." },
    { id: "wh_02", topic: "refunds/create", active: true, desc: "Triggers AI investigation of the refund cause to flag recurring product defects." },
    { id: "wh_03", topic: "customers/redact", active: true, desc: "Triggers automated GDPR data purge when a customer requests store erasure." },
    { id: "wh_04", topic: "customers/data_request", active: false, desc: "Triggers data package delivery when customer submits an access request (SAR)." }
  ]);

  // Shopify client secret states representation
  const [clientId, setClientId] = useState("shp_cli_9901428a11bc38a9f24b");
  const [clientSecret, setClientSecret] = useState("••••••••••••••••••••••••••••••••");
  const [showSecret, setShowSecret] = useState(false);

  // Trigger Mock OAuth exchange flow
  const triggerOAuthFlow = () => {
    if (!shopifyDomain.trim()) return;
    setIsConnecting(true);
    setOauthStep(1);
    setIsConnected(false);

    // Step 1: Redirect to Shopify OAuth permissions screen
    setTimeout(() => {
      setOauthStep(2);
      // Step 2: Receive authorization code
      setTimeout(() => {
        setOauthStep(3);
        // Step 3: Secure token exchange & store encrypted token
        setTimeout(() => {
          setIsConnected(true);
          setIsConnecting(false);
          setOauthStep(0);
          onAddAuditLog(
            "Shopify OAuth Recertified",
            `OAuth token exchanged and encrypted for shopify domain ${shopifyDomain}. Registered 4 webhook hooks.`,
            "API_INTEGRATION",
            "SUCCESS"
          );
        }, 1200);
      }, 1000);
    }, 1000);
  };

  const toggleWebhook = (id: string, topic: string, currentStatus: boolean) => {
    setWebhooks(prev => prev.map(w => w.id === id ? { ...w, active: !w.active } : w));
    onAddAuditLog(
      `Webhook Configuration Modified`,
      `Webhook webhook topic ${topic} state toggled to ${!currentStatus ? 'ACTIVE' : 'INACTIVE'}.`,
      "API_INTEGRATION",
      "WARNING"
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
      
      {/* Left panel: Shopify OAuth and Credentials Box (7 Cols on desktop) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Connection Sandbox Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">Shopify OAuth Core Gateway</h4>
              <p className="text-xs text-slate-400">Establish and authorize active Shopify API connections securely</p>
            </div>

            <div className="flex items-center space-x-1.5 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
              <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-400 animate-pulse" : "bg-rose-400"}`}></span>
              <span className="text-[11px] font-bold text-emerald-800">
                {isConnected ? "Shopify Active" : "Store Offline"}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            
            {/* Shopify domain input */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Shopify Shop Domain</label>
              <div className="flex space-x-2">
                <input 
                  type="text"
                  placeholder="your-shop.myshopify.com"
                  value={shopifyDomain}
                  onChange={(e) => setShopifyDomain(e.target.value)}
                  disabled={isConnecting}
                  className="bg-slate-50 border border-slate-200 rounded-xl text-xs p-3 outline-none font-mono text-slate-700 w-full focus:border-indigo-500 transition-all font-semibold"
                />
                <button
                  onClick={triggerOAuthFlow}
                  disabled={isConnecting}
                  className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-750 text-white font-bold px-4 py-2 text-xs rounded-xl transition-all cursor-pointer flex-shrink-0 flex items-center space-x-1"
                >
                  {isConnecting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Syncing...</span>
                    </>
                  ) : (
                    <span>Re-connect Store</span>
                  )}
                </button>
              </div>
            </div>

            {/* OAuth Progress Map */}
            {isConnecting && (
              <div className="bg-indigo-50/40 p-4 rounded-xl border border-indigo-100 text-xs space-y-3 font-sans">
                <h5 className="font-bold text-indigo-900 flex items-center space-x-1.5 font-display">
                  <RefreshCw className="w-4.5 h-4.5 text-indigo-500 animate-spin" />
                  <span>Interactive Shopify OAuth Handshake Live</span>
                </h5>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={oauthStep >= 1 ? "text-indigo-900 font-bold" : "text-slate-400"}>
                      1. Redirect to Shopify Store Authority ({shopifyDomain})
                    </span>
                    {oauthStep >= 1 && <span className="text-emerald-500 font-bold">✓</span>}
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={oauthStep >= 2 ? "text-indigo-900 font-bold" : "text-slate-400"}>
                      2. Exchange Authorization Code for Access Token
                    </span>
                    {oauthStep >= 2 && <span className="text-emerald-500 font-bold">✓</span>}
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={oauthStep >= 3 ? "text-indigo-900 font-bold" : "text-slate-400"}>
                      3. Encrypt Shopify Token with Server Master Key
                    </span>
                    {oauthStep >= 3 && <span className="text-emerald-500 animate-pulse">Running GCM...</span>}
                  </div>
                </div>
              </div>
            )}

            {/* Scopes scope list */}
            <div className="space-y-1.5 pt-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Authorized OAuth Scope Grants</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {["read_orders", "read_customers", "read_products", "write_webhooks"].map((scope) => (
                  <div key={scope} className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-center font-mono text-[10px] text-slate-600 flex items-center justify-center space-x-1 font-bold">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    <span>{scope}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Credentials Vault Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-1.5">
            <Lock className="w-4.5 h-4.5 text-indigo-500" />
            <h4 className="text-sm font-bold text-slate-900 font-display">Secure API Credentials Vault</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            API secrets are obfuscated and locked using AES-256 bits with a random IV salt block. These secrets never leave our backend container environment.
          </p>

          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Shopify API Client ID</label>
                <input 
                  type="text" 
                  readOnly 
                  value={clientId}
                  className="bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono p-2.5 text-slate-600 outline-none w-full select-all font-semibold"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">API Client Secret</label>
                <div className="relative">
                  <input 
                    type={showSecret ? "text" : "password"} 
                    readOnly 
                    value={showSecret ? "shp_sec_f830a9914bc8a7f9a2e104de" : clientSecret}
                    className="bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono p-2.5 text-slate-600 outline-none w-full pr-14 select-all font-semibold"
                  />
                  <button 
                    onClick={() => setShowSecret(!showSecret)}
                    className="absolute right-3 top-2.5 text-[10px] font-bold text-indigo-500 hover:underline"
                  >
                    {showSecret ? "Hide" : "Reveal"}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-start space-x-2">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800">Shopify Token Rotation Enabled:</strong> Automated credential refreshing occurs every 90 days. Next rotation scheduled for <span className="font-mono font-semibold">2026-10-07</span>.
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Right panel: Active Webhooks Hookboard (5 Cols on desktop) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Active Webhooks Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h4 className="text-sm font-bold text-slate-900 font-display">Active Webhook Hooks</h4>
              <p className="text-xs text-slate-400">Automated event listeners syncing Shopify to radar</p>
            </div>
            <Zap className="w-5 h-5 text-indigo-500 animate-pulse" />
          </div>

          <div className="space-y-3">
            {webhooks.map(wh => (
              <div key={wh.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors duration-250">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-xs text-slate-800 flex items-center space-x-1.5">
                    <span className={`w-2 h-2 rounded-full ${wh.active ? "bg-emerald-400" : "bg-slate-300"}`}></span>
                    <span>{wh.topic}</span>
                  </span>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={wh.active}
                      onChange={() => toggleWebhook(wh.id, wh.topic, wh.active)}
                      className="sr-only peer"
                    />
                    <div className="w-8 h-4 bg-slate-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-indigo-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3.5 after:transition-all peer-checked:bg-slate-900"></div>
                  </label>
                </div>
                
                <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                  {wh.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Webhook Endpoint indicator */}
          <div className="bg-[#0F172A] text-slate-300 p-3.5 rounded-xl border border-slate-800 font-mono text-[10px] space-y-1.5">
            <span className="text-indigo-400 uppercase font-bold text-[9px] tracking-wider block">Webhook Destination URL</span>
            <span className="break-all font-semibold text-slate-200">https://customerradar.app/api/shopify/webhooks</span>
          </div>
        </div>

        {/* Integration Hub info */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start space-x-3 text-xs text-slate-500 leading-relaxed">
          <HelpCircle className="w-5 h-5 text-indigo-500 flex-shrink-0" />
          <div className="space-y-1">
            <strong className="text-slate-700 block">Adding custom CRM connections?</strong>
            <span>You can configure Zendesk, HubSpot, and Gmail email filters from your team workspace settings. All text vectors are analyzed securely within our local environment.</span>
          </div>
        </div>

      </div>

    </div>
  );
}
