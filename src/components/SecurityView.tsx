import React, { useState } from "react";
import { AuditLog, EncryptionMeta } from "../types";
import { 
  ShieldCheck, 
  Lock, 
  FileText, 
  Eye, 
  EyeOff, 
  RefreshCw, 
  Key, 
  Terminal, 
  UserCheck, 
  AlertTriangle,
  FileSpreadsheet
} from "lucide-react";

interface SecurityViewProps {
  auditLogs: AuditLog[];
  onAddAuditLog: (action: string, details: string, category: string, status: string) => void;
}

export default function SecurityView({ auditLogs, onAddAuditLog }: SecurityViewProps) {
  // PII masking utility sandbox
  const [rawTextToMask, setRawTextToMask] = useState(
    "Hi, I am Sarah Jenkins. My email is sjenkins92@yahoo.com and my phone number is +1 (555) 987-6543. My order is ORD-9844."
  );
  const [maskedText, setMaskedText] = useState("");

  // Token Encryption Sandbox
  const [tokenInput, setTokenInput] = useState("shpat_a1b2c3d4e5f6g7h8i9j0_shopify_vault_token");
  const [secretKeyInput, setSecretKeyInput] = useState("radar-enterprises-crypt-secret");
  const [encryptedMeta, setEncryptedMeta] = useState<EncryptionMeta | null>({
    ciphertext: "v1:aes-256-gcm:d3a82e1c94b7f5e0:320fbf61a8a902b1c4b78ef561021bc0d53c7a9e",
    salt: "e4d9b2a1",
    iv: "d3a82e1c94b7f5e0",
    tag: "9f32b1a8d052c"
  });
  const [decryptedOutput, setDecryptedOutput] = useState("");
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);

  // Active Role Permissions
  const roles = [
    { name: "SecOps Architect", piiAccess: "FULL (Read/Decrypt)", gdprPurge: "YES", credentialRotate: "YES", webhookConfig: "YES" },
    { name: "SaaS Founder / Admin", piiAccess: "FULL (Read/Decrypt)", gdprPurge: "YES", credentialRotate: "YES", webhookConfig: "YES" },
    { name: "Data Protection Officer", piiAccess: "MASKED (Compliance Check Only)", gdprPurge: "YES (Audit Only)", credentialRotate: "NO", webhookConfig: "NO" },
    { name: "Support Manager", piiAccess: "PARTIAL (Anonymized)", gdprPurge: "NO (Request Purge)", credentialRotate: "NO", webhookConfig: "NO" },
    { name: "Analytics Analyst", piiAccess: "NONE (Aggregated charts only)", gdprPurge: "NO", credentialRotate: "NO", webhookConfig: "NO" }
  ];

  // Apply visual regex masking
  const testMaskingAction = () => {
    let text = rawTextToMask;
    // Email regex
    text = text.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[EMAIL_MASKED]");
    // Phone number regex
    text = text.replace(/\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}/g, "[PHONE_MASKED]");
    // Name (custom placeholder for demo)
    text = text.replace(/Sarah Jenkins/g, "[CUSTOMER_NAME_MASKED]");
    setMaskedText(text);

    onAddAuditLog(
      "PII Mask Simulator Tested",
      "User tested active regex filters on mock text block to verify GDPR Article 25 compliance rules.",
      "GDPR_COMPLIANCE",
      "SUCCESS"
    );
  };

  // Encrypt token via server endpoint
  const handleEncryptToken = async () => {
    setIsEncrypting(true);
    setDecryptedOutput("");
    try {
      const res = await fetch("/api/encrypt-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: tokenInput, secretKey: secretKeyInput })
      });
      const data = await res.json();
      if (data.ciphertext) {
        setEncryptedMeta({
          ciphertext: data.ciphertext,
          salt: data.salt,
          iv: data.iv,
          tag: data.tag
        });
        onAddAuditLog(
          "Token Encryption Completed",
          "Shopify Admin credentials token encrypted through AES-256 GCM cryptographic envelope.",
          "SECURITY",
          "SUCCESS"
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsEncrypting(false);
    }
  };

  // Decrypt token via server endpoint
  const handleDecryptToken = async () => {
    if (!encryptedMeta) return;
    setIsDecrypting(true);
    try {
      const res = await fetch("/api/decrypt-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ciphertext: encryptedMeta.ciphertext, secretKey: secretKeyInput })
      });
      const data = await res.json();
      setDecryptedOutput(data.token);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDecrypting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
      
      {/* GDPR & Masking (7 Cols) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* GDPR Compliance Core rules */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-center space-x-2.5 border-b border-slate-200 pb-4">
            <ShieldCheck className="w-5.5 h-5.5 text-emerald-500" />
            <div>
              <h4 className="text-base font-bold text-slate-900 font-display">GDPR Compliance Ledger</h4>
              <p className="text-xs text-slate-400">Merchant active rules under General Data Protection Regulation (Regulation EU 2016/679)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Article 17 (Right to Erasure)</span>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                Customers can request total erasure of database records, logs, and Shopify tracking vectors. Handled instantly from our ticket actions panel.
              </p>
            </div>
            
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">Article 25 (Privacy by Design)</span>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                Direct customer identifiers (emails, phone numbers, full names) are programmatically masked from the client browser logs by our PII pipeline.
              </p>
            </div>
          </div>

          {/* Interactive Regex Masking Sandbox */}
          <div className="space-y-3.5 pt-2">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">PII Masking Sanitization Simulator</span>
              <p className="text-xs text-slate-400 mb-2">Test how the raw customer interaction data is anonymized prior to client visualization</p>
            </div>

            <div className="space-y-3">
              <textarea 
                rows={2}
                value={rawTextToMask}
                onChange={(e) => setRawTextToMask(e.target.value)}
                className="w-full text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none font-mono text-slate-600 focus:border-indigo-500 transition-all font-semibold"
              />

              <div className="flex justify-end">
                <button
                  onClick={testMaskingAction}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 text-xs rounded-xl cursor-pointer transition-colors"
                >
                  Apply Anonymization Mask
                </button>
              </div>

              {maskedText && (
                <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100/60 font-mono text-xs text-emerald-850 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-emerald-600 block">Masked Sanitized Output</span>
                  <p className="font-semibold">"{maskedText}"</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Token Encryption Simulator Box (Advanced Security representation) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center space-x-1.5">
            <Lock className="w-5 h-5 text-indigo-500" />
            <h4 className="text-sm font-bold text-slate-900 font-display">AES-256 GCM Cryptographic Sandbox</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Encrypt and decrypt secrets interactively. In production, Shopify Access tokens are stored inside our vault using authenticated AEAD encryption (AES-256 GCM) with an initialization vector (IV) to prevent cipher duplication.
          </p>

          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Raw Token Secret (e.g. Shopify Token)</label>
                <input 
                  type="text"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  className="w-full text-xs font-mono bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-indigo-500 transition-all font-semibold"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 font-mono">Master Vault Key</label>
                <input 
                  type="password"
                  value={secretKeyInput}
                  onChange={(e) => setSecretKeyInput(e.target.value)}
                  className="w-full text-xs font-mono bg-slate-50 border border-slate-200 p-2.5 rounded-xl outline-none focus:border-indigo-500 transition-all font-semibold"
                />
              </div>
            </div>

            <div className="flex space-x-2 pt-1">
              <button 
                onClick={handleEncryptToken}
                disabled={isEncrypting}
                className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl font-bold transition-colors cursor-pointer w-1/2 flex items-center justify-center space-x-1 shadow-sm"
              >
                {isEncrypting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Key className="w-3.5 h-3.5" />}
                <span>Encrypt (AES-256 GCM)</span>
              </button>
              <button 
                onClick={handleDecryptToken}
                disabled={isDecrypting || !encryptedMeta}
                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 px-4 py-2.5 rounded-xl font-bold transition-colors cursor-pointer w-1/2 flex items-center justify-center space-x-1"
              >
                {isDecrypting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Eye className="w-3.5 h-3.5" />}
                <span>Decrypt Ciphertext</span>
              </button>
            </div>

            {/* Cryptographic metadata output */}
            {encryptedMeta && (
              <div className="bg-[#0F172A] text-slate-200 p-4 rounded-xl font-mono text-[11px] space-y-3 border border-slate-800 shadow-inner">
                <div className="flex items-center space-x-1.5 border-b border-slate-800 pb-2">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="font-bold text-indigo-400">Cipher Output Registers (AEAD Block)</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase block font-bold">Generated IV (12-Byte Salt)</span>
                    <span className="text-slate-300 select-all font-semibold">{encryptedMeta.iv}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase block font-bold">Auth Tag (16-Byte Tag)</span>
                    <span className="text-slate-300 select-all font-semibold">{encryptedMeta.tag}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-slate-400 uppercase block font-bold">GCM Envelope Ciphertext (Base64)</span>
                  <span className="text-slate-300 break-all select-all font-bold">{encryptedMeta.ciphertext}</span>
                </div>
              </div>
            )}

            {decryptedOutput && (
              <div className="p-3.5 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-100 flex items-center space-x-2 font-semibold">
                <UserCheck className="w-4 h-4 text-emerald-600 font-bold" />
                <span><strong>Decrypted Token Result:</strong> <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-200 text-emerald-700">{decryptedOutput}</code></span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Role Access Control and Live Audit Logs (5 Cols) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Role Access Control table */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-slate-900 font-display">Role-Based Access Controls (RBAC)</h4>
          <p className="text-xs text-slate-400">Configured permission registers limiting exposure of raw customer feedback</p>

          <div className="space-y-2.5 max-h-56 overflow-y-auto">
            {roles.map((r, i) => (
              <div key={i} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex justify-between items-center hover:bg-slate-100/50 transition-all">
                <div>
                  <span className="font-extrabold text-slate-800 block">{r.name}</span>
                  <span className="text-[10px] text-slate-400 mt-1 block font-mono font-bold">PII: {r.piiAccess}</span>
                </div>
                <div className="text-right">
                  <span className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full ${
                    r.gdprPurge.startsWith("YES") ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-500"
                  }`}>
                    {r.gdprPurge.includes("YES") ? "Purge: YES" : "Purge: NO"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Audit Log Stream */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-slate-800">
          <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h4 className="text-sm font-bold text-slate-900 font-display">Live Secure Audit Logs</h4>
            <span className="text-[10px] font-mono font-bold bg-slate-200 text-slate-600 px-2.5 py-0.5 rounded-full uppercase">
              Immutable Ledger
            </span>
          </div>

          <div className="divide-y divide-slate-150 max-h-96 overflow-y-auto">
            {auditLogs.map((log) => (
              <div key={log.id} className="p-4.5 space-y-2.5 text-xs hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-extrabold text-slate-800 block font-sans text-[12px]">{log.action}</span>
                    <span className="text-[10px] text-slate-400 font-mono font-bold">
                      {new Date(log.timestamp).toLocaleString()}
                    </span>
                  </div>
                  
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full font-mono uppercase ${
                    log.status === "SUCCESS" ? "bg-emerald-100 text-emerald-800" : 
                    log.status === "WARNING" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"
                  }`}>
                    {log.status}
                  </span>
                </div>

                <p className="text-slate-600 leading-relaxed font-sans text-[11px] font-semibold">
                  {log.details}
                </p>

                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono font-bold pt-1 border-t border-slate-100">
                  <span>Actor: {log.actor} ({log.role})</span>
                  <span>IP: {log.ipAddress}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
