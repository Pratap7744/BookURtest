import { useState } from "react";
import {
  User, Mail, Phone, MapPin, Building2, CreditCard,
  Upload, Save, ChevronDown, AlertCircle, BadgeCheck,
} from "lucide-react";

/* ── Reusable Field ──────────────────────────────────────────────────────── */
const Field = ({ label, icon: Icon, value, onChange, type = "text", placeholder = "", half = false, readOnly = false }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6, gridColumn: half ? "span 1" : "span 2" }}>
    <label style={s.label}>{label}</label>
    <div style={{ position: "relative" }}>
      <Icon size={14} color="#d1d5db" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        readOnly={readOnly}
        style={{
          ...s.input,
          background: readOnly ? "#fafaf8" : "#fff",
          color: readOnly ? "#6b7280" : "#111",
          cursor: readOnly ? "not-allowed" : "text",
        }}
        onFocus={(e) => { if (!readOnly) e.target.style.borderColor = "#f5c100"; }}
        onBlur={(e)  => { e.target.style.borderColor = "#f0ede6"; }}
      />
    </div>
  </div>
);

/* ── Select Field ────────────────────────────────────────────────────────── */
const SelectField = ({ label, icon: Icon, value, onChange, options = [], placeholder = "Choose..." }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <label style={s.label}>{label}</label>
    <div style={{ position: "relative" }}>
      <Icon size={14} color="#d1d5db" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", zIndex: 1 }} />
      <ChevronDown size={13} color="#d1d5db" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
      <select value={value} onChange={onChange}
        style={{ ...s.input, appearance: "none", cursor: "pointer", color: value ? "#111" : "#9ca3af" }}
        onFocus={(e) => (e.target.style.borderColor = "#f5c100")}
        onBlur={(e)  => (e.target.style.borderColor = "#f0ede6")}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  </div>
);

/* ── Upload Button ───────────────────────────────────────────────────────── */
const UploadBtn = ({ label, sublabel, onChange, file }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    <label style={s.label}>{label}</label>
    <label style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "10px 16px", borderRadius: 10, cursor: "pointer",
      border: `1.5px dashed ${file ? "#f5c100" : "#e5e7eb"}`,
      background: file ? "#fffbeb" : "#fafaf8",
      transition: "all 0.15s", width: "fit-content",
    }}>
      <Upload size={14} color={file ? "#b45309" : "#9ca3af"} />
      <span style={{ fontSize: 12, fontWeight: 700, color: file ? "#b45309" : "#6b7280" }}>
        {file ? file.name : "Upload Here"}
      </span>
      <input type="file" style={{ display: "none" }} onChange={onChange} />
    </label>
    {sublabel && <span style={{ fontSize: 10, color: "#9ca3af", fontWeight: 500 }}>{sublabel}</span>}
  </div>
);

/* ── Section Card ────────────────────────────────────────────────────────── */
const Section = ({ title, subtitle, icon: Icon, iconColor = "#b45309", iconBg = "#fffbeb", children }) => (
  <div style={s.card}>
    <div style={s.cardHeader}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: iconBg, border: `1.5px solid ${iconColor}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color={iconColor} />
        </div>
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 900, color: "#111", margin: 0 }}>{title}</h3>
          <p style={{ fontSize: 11, color: "#9ca3af", margin: "2px 0 0", fontWeight: 500 }}>{subtitle}</p>
        </div>
      </div>
    </div>
    <div style={{ padding: "24px 28px" }}>{children}</div>
  </div>
);

/* ── DISTRICTS & TALUKAS ─────────────────────────────────────────────────── */
const DISTRICTS = ["Pune", "Satara", "Kolhapur", "Sangli", "Solapur", "Nashik", "Aurangabad", "Nagpur", "Mumbai"];
const TALUKAS = {
  Pune:   ["Haveli", "Mulshi", "Maval", "Bhor", "Velhe", "Purandar", "Baramati", "Indapur"],
  Satara: ["Satara", "Karad", "Wai", "Patan", "Mahabaleshwar", "Phaltan"],
  Kolhapur: ["Karveer", "Hatkanangle", "Shahuwadi", "Radhanagari"],
};

/* ── Main AccountPage ────────────────────────────────────────────────────── */
const AccountPage = ({ user = {} }) => {
  const [personal, setPersonal] = useState({
    labName:   user.labName  || "District Quality Control Lab",
    email:     user.email    || "komal@qhills.com",
    phone:     user.phone    || "7030822075",
    address:   "",
    city:      "",
    district:  "",
    taluka:    "",
  });

  const [bank, setBank] = useState({
    bankName:      "",
    ifscCode:      "",
    accountNumber: "",
    branchName:    "",
    gstNumber:     "",
    applyGst:      "",
  });

  const [files, setFiles] = useState({
    nablCopy:        null,
    labApproval:     null,
    otherDoc:        null,
    cancelCheque:    null,
    gstCertificate:  null,
  });

  const [saved, setSaved] = useState(false);

  const updP = (k) => (e) => setPersonal((p) => ({ ...p, [k]: e.target.value }));
  const updB = (k) => (e) => setBank((b) => ({ ...b, [k]: e.target.value }));
  const updF = (k) => (e) => setFiles((f) => ({ ...f, [k]: e.target.files[0] || null }));

  const handleSave = () => {
    console.log("💾 Saving account info:", { personal, bank, files });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const talukaOptions = TALUKAS[personal.district] || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <style>{`@keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }`}</style>

      {/* ── Profile Header ── */}
      <div style={{ ...s.card, padding: 0, overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(135deg,#f5c100,#e6a800)", padding: "28px 28px 0", position: "relative" }}>
          {/* Avatar */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#1a0f00", border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: -24, flexShrink: 0, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}>
              <User size={36} color="#fff" />
            </div>
            <div style={{ paddingBottom: 28 }}>
              <h2 style={{ fontSize: 20, fontWeight: 900, color: "#1a0f00", margin: "0 0 2px" }}>
                Welcome, {personal.labName.split(" ")[0]} 👋
              </h2>
              <p style={{ fontSize: 12, color: "rgba(26,15,0,0.6)", margin: 0, fontWeight: 600 }}>{personal.email}</p>
            </div>
          </div>
        </div>

        {/* Lab info strip */}
        <div style={{ padding: "32px 28px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={s.infoRow}>
            <Building2 size={14} color="#b45309" />
            <div>
              <span style={s.infoLabel}>Laboratory Name</span>
              <span style={s.infoValue}>{personal.labName}</span>
            </div>
          </div>
          <div style={s.infoRow}>
            <Mail size={14} color="#b45309" />
            <div>
              <span style={s.infoLabel}>Email ID</span>
              <span style={s.infoValue}>{personal.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Note Banner ── */}
      <div style={{ borderRadius: 12, padding: "14px 18px", background: "#fffbeb", border: "1.5px solid #fde68a", display: "flex", alignItems: "flex-start", gap: 10 }}>
        <AlertCircle size={16} color="#b45309" style={{ flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontSize: 12, fontWeight: 600, color: "#92400e", margin: 0, lineHeight: 1.6 }}>
          <strong>Note:</strong> If you do not fill in all the required information, the admin will not grant access to the Add Test feature.
        </p>
      </div>

      {/* ── Personal Info ── */}
      <Section title="Personal Info" subtitle="Update your personal information" icon={User}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="Laboratory Name" icon={Building2} value={personal.labName} onChange={updP("labName")} placeholder="Enter lab name" half />
          <Field label="Email ID" icon={Mail} value={personal.email} onChange={updP("email")} type="email" placeholder="Enter email" half readOnly />
          <Field label="Phone Number" icon={Phone} value={personal.phone} onChange={updP("phone")} type="tel" placeholder="10-digit number" half />
          <div style={{ gridColumn: "span 2" }}>
            <Field label="Address" icon={MapPin} value={personal.address} onChange={updP("address")} placeholder="Enter your address" />
          </div>
          <Field label="City" icon={MapPin} value={personal.city} onChange={updP("city")} placeholder="Enter your city name" half />

          {/* District */}
          <SelectField
            label="Select District *"
            icon={MapPin}
            value={personal.district}
            onChange={(e) => setPersonal((p) => ({ ...p, district: e.target.value, taluka: "" }))}
            options={DISTRICTS}
            placeholder="Choose district"
          />

          {/* Taluka */}
          <SelectField
            label="Select Taluka *"
            icon={MapPin}
            value={personal.taluka}
            onChange={updP("taluka")}
            options={talukaOptions}
            placeholder={personal.district ? "Choose taluka" : "Select district first"}
          />
        </div>

        {/* Document Uploads */}
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid #f0ede6" }}>
          <p style={{ fontSize: 12, fontWeight: 800, color: "#374151", margin: "0 0 16px", textTransform: "uppercase", letterSpacing: ".1em" }}>Documents</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <UploadBtn label="Registration / NABL Copy" onChange={updF("nablCopy")}       file={files.nablCopy} />
            <UploadBtn label="Lab Approval Certificate" onChange={updF("labApproval")}    file={files.labApproval} />
            <UploadBtn label="GST Certificate"          onChange={updF("gstCertificate")} file={files.gstCertificate} />
            <UploadBtn label="Other Documents"          onChange={updF("otherDoc")}       file={files.otherDoc} sublabel="Upload any additional doc" />
          </div>
        </div>
      </Section>

      {/* ── Bank Details ── */}
      <Section title="Bank Details" subtitle="Update your bank account information" icon={CreditCard} iconColor="#1d4ed8" iconBg="#eff6ff">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="Bank Name"       icon={CreditCard} value={bank.bankName}      onChange={updB("bankName")}      placeholder="Enter bank name"           half />
          <Field label="IFSC Code"       icon={CreditCard} value={bank.ifscCode}      onChange={updB("ifscCode")}      placeholder="Enter IFSC code"           half />
          <Field label="Account Number"  icon={CreditCard} value={bank.accountNumber} onChange={updB("accountNumber")} placeholder="Enter bank account number" half />
          <Field label="Branch Name"     icon={CreditCard} value={bank.branchName}    onChange={updB("branchName")}    placeholder="Enter branch name"         half />

          {/* GST */}
          <div style={{ gridColumn: "span 2", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, paddingTop: 8, borderTop: "1px solid #f0ede6", marginTop: 4 }}>
            <SelectField
              label="Apply GST to test amount?"
              icon={BadgeCheck}
              value={bank.applyGst}
              onChange={updB("applyGst")}
              options={["Yes", "No"]}
              placeholder="Choose..."
            />
            <Field label="GST Number (optional)" icon={BadgeCheck} value={bank.gstNumber} onChange={updB("gstNumber")} placeholder="Enter GST number" half />
          </div>

          {/* Cancel Cheque */}
          <div style={{ gridColumn: "span 2", paddingTop: 8, borderTop: "1px solid #f0ede6", marginTop: 4 }}>
            <UploadBtn label="Cancel Cheque Photo" sublabel="Max: 2 MB" onChange={updF("cancelCheque")} file={files.cancelCheque} />
          </div>
        </div>
      </Section>

      {/* ── Save Button ── */}
      <div style={{ display: "flex", justifyContent: "flex-end", paddingBottom: 8 }}>
        <button
          onClick={handleSave}
          style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "12px 32px", borderRadius: 12, border: "none",
            fontSize: 14, fontWeight: 800, cursor: "pointer",
            background: saved ? "#16a34a" : "linear-gradient(135deg,#f5c100,#e6a800)",
            color: saved ? "#fff" : "#1a0f00",
            boxShadow: saved ? "0 4px 16px rgba(22,163,74,0.35)" : "0 4px 16px rgba(245,193,0,0.4)",
            transition: "all 0.3s",
          }}
        >
          {saved ? <><BadgeCheck size={16} />Saved!</> : <><Save size={16} />Update Info</>}
        </button>
      </div>
    </div>
  );
};

/* ── Styles ──────────────────────────────────────────────────────────────── */
const s = {
  card: {
    background: "#fff", borderRadius: 16,
    border: "1px solid #f0ede6",
    boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
    overflow: "hidden",
  },
  cardHeader: {
    padding: "18px 28px",
    borderBottom: "1px solid #f0ede6",
    background: "linear-gradient(90deg,#fffdf5,#fff)",
  },
  label: {
    fontSize: 10, fontWeight: 900,
    textTransform: "uppercase", letterSpacing: ".15em", color: "#9ca3af",
  },
  input: {
    width: "100%", padding: "10px 12px 10px 34px",
    borderRadius: 10, border: "1.5px solid #f0ede6",
    fontSize: 13, fontWeight: 600,
    outline: "none", fontFamily: "inherit",
    boxSizing: "border-box", transition: "border-color 0.15s",
  },
  infoRow: {
    display: "flex", alignItems: "flex-start", gap: 10,
  },
  infoLabel: {
    display: "block", fontSize: 10, fontWeight: 700,
    textTransform: "uppercase", letterSpacing: ".1em", color: "#9ca3af",
  },
  infoValue: {
    display: "block", fontSize: 13, fontWeight: 700, color: "#111", marginTop: 2,
  },
};

export default AccountPage;