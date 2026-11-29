import { useState, useRef, useCallback, useEffect } from "react";

const STRUCTURES = [
  { number: 1, name: "Zęby" },
  { number: 2, name: "Wyrostek zębodołowy szczęki" },
  { number: 3, name: "Część zębodołowa żuchwy" },
  { number: 4, name: "Jama nosowa" },
  { number: 5, name: "Małżowina nosowa dolna" },
  { number: 6, name: "Przegroda nosa" },
  { number: 7, name: "Kolec nosowy przedni" },
  { number: 8, name: "Podniebienie twarde" },
  { number: 9, name: "Podniebienie miękkie" },
  { number: 10, name: "Powietrze pomiędzy podniebieniem a powierzchnią języka" },
  { number: 11, name: "Grzbiet języka" },
  { number: 12, name: "Dolny brzeg oczodołu" },
  { number: 13, name: "Zatoka szczękowa: ściana przyśrodkowa, dolna, tylno-boczna" },
  { number: 14, name: "Kość jarzmowa" },
  { number: 15, name: "Panewka stawu skroniowo-żuchwowego" },
  { number: 16, name: "Otwór słuchowy zewnętrzny" },
  { number: 17, name: "Płatek ucha" },
  { number: 18, name: "Tylna ściana nosogardzieli" },
  { number: 19, name: "Więzadło rylcowo-gnykowe, jeżeli jest uwapnione" },
  { number: 20, name: "Kręgosłup szyjny" },
  { number: 21, name: "Wyrostek kłykciowy" },
  { number: 22, name: "Wyrostek dziobiasty" },
  { number: 23, name: "Gałąź żuchwy" },
  { number: 24, name: "Kąt żuchwy" },
  { number: 25, name: "Trzon żuchwy" },
  { number: 26, name: "Otwór żuchwy" },
  { number: 27, name: "Kanał żuchwy" },
  { number: 28, name: "Otwór bródkowy" },
  { number: 29, name: "Otwór językowy" },
  { number: 30, name: "Kość gnykowa" },
];

export default function OPGMapper() {
  const [image, setImage] = useState(null);
  const [markers, setMarkers] = useState({});
  const [activeStructure, setActiveStructure] = useState(null);
  const [exportData, setExportData] = useState("");
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
    }
  };

  const handleClick = useCallback(
    (e) => {
      if (!activeStructure || !imgRef.current) return;
      const rect = imgRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMarkers((prev) => ({
        ...prev,
        [activeStructure]: { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 },
      }));
      const currentIdx = STRUCTURES.findIndex((s) => s.number === activeStructure);
      if (currentIdx < STRUCTURES.length - 1) {
        setActiveStructure(STRUCTURES[currentIdx + 1].number);
      } else {
        setActiveStructure(null);
      }
    },
    [activeStructure]
  );

  const generateExport = () => {
    const sqlLines = Object.entries(markers)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([num, pos]) => {
        const s = STRUCTURES.find((st) => st.number === Number(num));
        const normalized = s.name
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\u0142/g, "l")
          .replace(/\s+/g, " ");
        return `  (gen_random_uuid(), 'opg_standard_01', ${num}, '${s.name}', '${normalized}', '{}', ${pos.x}, ${pos.y}, NULL, 1, now())`;
      });

    const sql = `INSERT INTO opg_structures (id, atlas_id, structure_number, name_pl, name_pl_normalized, accepted_aliases, pos_x_pct, pos_y_pct, region, difficulty, created_at)\nVALUES\n${sqlLines.join(",\n")}\nON CONFLICT (atlas_id, structure_number) DO UPDATE SET\n  pos_x_pct = EXCLUDED.pos_x_pct,\n  pos_y_pct = EXCLUDED.pos_y_pct;`;

    const json = Object.entries(markers)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([num, pos]) => {
        const s = STRUCTURES.find((st) => st.number === Number(num));
        return { number: Number(num), name: s.name, x: pos.x, y: pos.y };
      });

    setExportData(`-- SQL INSERT\n${sql}\n\n-- JSON\n${JSON.stringify(json, null, 2)}`);
  };

  const mappedCount = Object.keys(markers).length;
  const progress = Math.round((mappedCount / 30) * 100);

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--color-text-primary)" }}>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 60%", minWidth: "300px" }}>
          {!image ? (
            <div
              style={{
                border: "2px dashed var(--color-border-secondary)",
                borderRadius: "var(--border-radius-lg)",
                padding: "3rem",
                textAlign: "center",
                background: "var(--color-background-secondary)",
              }}
            >
              <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", margin: "0 0 12px" }}>
                Wrzuć zdjęcie OPG
              </p>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>
          ) : (
            <div
              ref={containerRef}
              style={{ position: "relative", cursor: activeStructure ? "crosshair" : "default" }}
            >
              <img
                ref={imgRef}
                src={image}
                alt="OPG"
                onClick={handleClick}
                style={{
                  width: "100%",
                  display: "block",
                  borderRadius: "var(--border-radius-md)",
                  border: "0.5px solid var(--color-border-tertiary)",
                }}
              />
              {Object.entries(markers).map(([num, pos]) => (
                <div
                  key={num}
                  style={{
                    position: "absolute",
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: "translate(-50%, -50%)",
                    width: Number(num) === activeStructure ? "28px" : "22px",
                    height: Number(num) === activeStructure ? "28px" : "22px",
                    borderRadius: "50%",
                    background: Number(num) === activeStructure ? "#C9A84C" : "rgba(201, 168, 76, 0.7)",
                    border: "2px solid #fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    fontWeight: "500",
                    color: "#fff",
                    pointerEvents: "none",
                    zIndex: Number(num) === activeStructure ? 10 : 1,
                  }}
                >
                  {num}
                </div>
              ))}
              {activeStructure && (
                <div
                  style={{
                    position: "absolute",
                    top: "8px",
                    left: "8px",
                    background: "rgba(0,42,39,0.85)",
                    color: "#C9A84C",
                    padding: "6px 12px",
                    borderRadius: "var(--border-radius-md)",
                    fontSize: "13px",
                    fontWeight: "500",
                    zIndex: 20,
                  }}
                >
                  Kliknij pozycję: #{activeStructure} — {STRUCTURES.find((s) => s.number === activeStructure)?.name}
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ flex: "0 0 280px" }}>
          <div
            style={{
              background: "var(--color-background-secondary)",
              borderRadius: "var(--border-radius-md)",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p style={{ fontSize: "13px", color: "var(--color-text-secondary)", margin: "0 0 4px" }}>Postęp</p>
            <p style={{ fontSize: "20px", fontWeight: "500", margin: "0" }}>
              {mappedCount}/30 ({progress}%)
            </p>
            <div
              style={{
                height: "4px",
                background: "var(--color-border-tertiary)",
                borderRadius: "2px",
                marginTop: "8px",
              }}
            >
              <div
                style={{
                  height: "4px",
                  width: `${progress}%`,
                  background: "#C9A84C",
                  borderRadius: "2px",
                  transition: "width 0.3s",
                }}
              />
            </div>
          </div>

          <div
            style={{
              maxHeight: "400px",
              overflowY: "auto",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            {STRUCTURES.map((s) => {
              const mapped = markers[s.number];
              const isActive = activeStructure === s.number;
              return (
                <div
                  key={s.number}
                  onClick={() => {
                    if (image) setActiveStructure(s.number);
                  }}
                  style={{
                    padding: "8px 12px",
                    fontSize: "12px",
                    cursor: image ? "pointer" : "default",
                    borderBottom: "0.5px solid var(--color-border-tertiary)",
                    background: isActive
                      ? "var(--color-background-info)"
                      : mapped
                      ? "var(--color-background-success)"
                      : "transparent",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>
                    <span style={{ fontWeight: "500", marginRight: "6px" }}>{s.number}.</span>
                    {s.name}
                  </span>
                  {mapped && (
                    <span style={{ fontSize: "10px", color: "var(--color-text-success)" }}>
                      {mapped.x}, {mapped.y}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            <button
              onClick={() => {
                if (image) setActiveStructure(STRUCTURES[0].number);
              }}
              style={{ flex: 1, fontSize: "13px" }}
            >
              Start od #1
            </button>
            <button onClick={generateExport} style={{ flex: 1, fontSize: "13px" }} disabled={mappedCount === 0}>
              Eksportuj
            </button>
          </div>
          <button
            onClick={() => {
              setMarkers({});
              setActiveStructure(null);
              setExportData("");
            }}
            style={{ width: "100%", marginTop: "8px", fontSize: "13px" }}
          >
            Reset
          </button>
        </div>
      </div>

      {exportData && (
        <div style={{ marginTop: "16px" }}>
          <textarea
            readOnly
            value={exportData}
            style={{
              width: "100%",
              height: "300px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-md)",
              padding: "12px",
              color: "var(--color-text-primary)",
              resize: "vertical",
            }}
          />
          <button
            onClick={() => navigator.clipboard?.writeText(exportData)}
            style={{ marginTop: "8px", fontSize: "13px" }}
          >
            Kopiuj do schowka
          </button>
        </div>
      )}
    </div>
  );
}
