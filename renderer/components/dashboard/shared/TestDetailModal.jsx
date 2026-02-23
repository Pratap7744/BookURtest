import { X, Plus, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { addTest } from "../../../services/api";

const INPUT_STYLE = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: 11,
  border: "2px solid #f0ede6",
  fontSize: 13,
  fontWeight: 600,
  color: "#111",
  background: "#fff",
  outline: "none",
  boxSizing: "border-box",
  transition: "border-color 0.15s",
};

const LABEL_STYLE = {
  fontSize: 9,
  fontWeight: 900,
  textTransform: "uppercase",
  letterSpacing: ".16em",
  color: "#9ca3af",
  marginBottom: 6,
  display: "block",
};

const EMPTY = { title: "", test: "", unit: "", price: "", expiredDate: "" };

const AddTestModal = ({
  onClose,
  onSave,
  editData = null,
  materialOptions = [],
  materialsLoading = false,
  materialsError = null,
}) => {
  const [form,    setForm]    = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const [focused, setFocused] = useState("");

  /* Pre-fill when editing */
  useEffect(() => {
    if (editData) {
      setForm({
        title:       editData.material ?? editData.title ?? "",
        test:        editData.test        ?? "",
        unit:        editData.unit        ?? "",
        price:       editData.amount != null ? String(editData.amount) : "",
        expiredDate: editData.expiredDate  ?? "",
      });
    } else {
      setForm(EMPTY);
    }
  }, [editData]);

  /* Auto-fill test/unit/price when a known material is selected */
  const handleTitleChange = (val) => {
    const matched = materialOptions.find((o) => o.value === val);
    setForm((f) => ({
      ...f,
      title: val,
      test:  matched?.test  ?? f.test,
      unit:  matched?.unit  ?? f.unit,
      price: matched?.price != null ? String(matched.price) : f.price,
    }));
  };

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.title.trim()) { setError("Material / Title is required."); return; }
    if (!form.test.trim())  { setError("Test name is required.");        return; }
    if (!form.unit.trim())  { setError("Unit is required.");             return; }
    if (!form.expiredDate)  { setError("Expiry date is required.");      return; }

    setError("");
    setLoading(true);
    try {
      await addTest({
        title:       form.title.trim(),
        test:        form.test.trim(),
        unit:        form.unit.trim(),
        price:       form.price ? Number(form.price) : null,
        expiredDate: form.expiredDate,
      });
      onSave(form);   // update local table in AddTestPage
      onClose();
    } catch (err) {
      console.error("❌ addTest error:", err.message);
      setError(err.message || "Failed to save test. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputProps = (key) => ({
    style: {
      ...INPUT_STYLE,
      borderColor: focused === key ? "#f5c100" : "#f0ede6",
      boxShadow:   focused === key ? "0 0 0 3px rgba(245,193,0,0.15)" : "none",
    },
    onFocus: () => setFocused(key),
    onBlur:  () => setFocused(""),
  });

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 16, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(6px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: 520,
          borderRadius: 24, background: "#fff",
          boxShadow: "0 32px 80px rgba(0,0,0,0.22)",
          border: "1px solid #f0ede6", overflow: "hidden",
        }}
      >
        {/* ── Header ── */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 24px", borderBottom: "1px solid #f0ede6",
          background: "linear-gradient(90deg,#fffdf5,#fff)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: "#fffbeb", border: "1.5px solid #fde68a",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Plus size={18} color="#b45309" />
            </div>
            <div>
              <h2 style={{ fontSize: 16, fontWeight: 900, color: "#111", margin: 0 }}>
                {editData ? "Edit Test" : "Add New Test"}
              </h2>
              <p style={{ fontSize: 11, color: "#9ca3af", margin: "2px 0 0", fontWeight: 500 }}>
                {editData ? "Update test details" : "Fill in the details below"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 34, height: 34, borderRadius: 10,
              border: "none", background: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f3f4f6"; e.currentTarget.style.color = "#374151"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#9ca3af"; }}
          >
            <X size={18} />
          </button>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Error banner */}
          {error && (
            <div style={{
              padding: "10px 14px", borderRadius: 11,
              background: "#fef2f2", border: "1.5px solid #fecaca",
              color: "#dc2626", fontSize: 12, fontWeight: 700,
            }}>
              {error}
            </div>
          )}

          {/* Material / Title */}
          <div>
            <label style={LABEL_STYLE}>Material / Title *</label>
            {materialsLoading ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", borderRadius: 11, border: "2px solid #f0ede6", fontSize: 12, color: "#9ca3af" }}>
                <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} /> Loading materials…
              </div>
            ) : materialOptions.length > 0 ? (
              <select
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                {...inputProps("title")}
              >
                <option value="">— Select or type material —</option>
                {materialOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                placeholder="e.g. Cement, Steel, Concrete"
                value={form.title}
                onChange={set("title")}
                {...inputProps("title")}
              />
            )}
            {materialsError && (
              <p style={{ fontSize: 11, color: "#dc2626", marginTop: 4 }}>⚠ Could not load materials — enter manually</p>
            )}
          </div>

          {/* Test Name */}
          <div>
            <label style={LABEL_STYLE}>Test Name *</label>
            <input
              type="text"
              placeholder="e.g. Compressive Strength"
              value={form.test}
              onChange={set("test")}
              {...inputProps("test")}
            />
          </div>

          {/* Unit & Price — side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={LABEL_STYLE}>Unit *</label>
              <input
                type="text"
                placeholder="e.g. MPa, mm, kN/m²"
                value={form.unit}
                onChange={set("unit")}
                {...inputProps("unit")}
              />
            </div>
            <div>
              <label style={LABEL_STYLE}>Price (₹)</label>
              <input
                type="number"
                placeholder="Leave blank = Govt. Price"
                value={form.price}
                onChange={set("price")}
                min={0}
                {...inputProps("price")}
              />
            </div>
          </div>

          {/* Expiry Date */}
          <div>
            <label style={LABEL_STYLE}>Expiry Date *</label>
            <input
              type="date"
              value={form.expiredDate}
              onChange={set("expiredDate")}
              {...inputProps("expiredDate")}
            />
          </div>
        </div>

        {/* ── Footer ── */}
        <div style={{
          display: "flex", gap: 10, justifyContent: "flex-end",
          padding: "14px 24px", borderTop: "1px solid #f0ede6", background: "#fafaf8",
        }}>
          <button
            onClick={onClose}
            style={{
              padding: "10px 20px", borderRadius: 11,
              border: "1.5px solid #e5e7eb", fontSize: 12, fontWeight: 700,
              background: "#fff", color: "#374151", cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f9fafb")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "10px 22px", borderRadius: 11,
              border: "none", fontSize: 12, fontWeight: 800,
              background: loading ? "#fde68a" : "linear-gradient(135deg,#f5c100,#e6a800)",
              color: "#1a0f00", cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 4px 14px rgba(245,193,0,0.35)",
              opacity: loading ? 0.75 : 1, transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => { if (!loading) e.currentTarget.style.opacity = ".88"; }}
            onMouseLeave={(e) => { if (!loading) e.currentTarget.style.opacity = "1"; }}
          >
            {loading
              ? <><Loader2 size={13} style={{ animation: "spin 1s linear infinite" }} /> Saving…</>
              : <><Plus size={13} /> {editData ? "Update Test" : "Save Test"}</>
            }
          </button>
        </div>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default AddTestModal;