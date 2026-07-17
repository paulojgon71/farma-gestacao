import { useState, useMemo } from "react";
import { Search, Pill, Stethoscope, ChevronDown, ChevronUp, TriangleAlert } from "lucide-react";
import { DRUGS, SYMPTOMS, RATING_META } from "./data.js";

function Segment({ label, rating }) {
  const meta = RATING_META[rating];
  return (
    <div className="flex-1 min-w-0">
      <div
        className="h-9 rounded-md flex items-center justify-center text-xs font-semibold tracking-wide"
        style={{ backgroundColor: meta.bg, color: meta.color, border: `1px solid ${meta.color}33` }}
      >
        {label}
      </div>
    </div>
  );
}

function DrugCard({ drug, expanded, onToggle }) {
  return (
    <div className="rounded-xl border border-[#DDE2E1] bg-white overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3"
      >
        <div>
          <div className="font-semibold text-[#16221F] text-[15px]">{drug.name}</div>
          <div className="text-[12px] text-[#6B7573]">{drug.classe}</div>
        </div>
        {expanded ? <ChevronUp size={18} className="text-[#6B7573] shrink-0" /> : <ChevronDown size={18} className="text-[#6B7573] shrink-0" />}
      </button>

      <div className="px-4 pb-3 flex gap-1.5">
        <Segment label="T1" rating={drug.preg.t1} />
        <Segment label="T2" rating={drug.preg.t2} />
        <Segment label="T3" rating={drug.preg.t3} />
        <Segment label="Amam." rating={drug.lact.rating} />
      </div>

      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-[#EDEFEE] space-y-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7573] mb-1">Gravidez</div>
            <p className="text-[13px] text-[#2A3532] leading-snug">{drug.preg.nota}</p>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#6B7573] mb-1">Amamentação</div>
            <p className="text-[13px] text-[#2A3532] leading-snug">{drug.lact.nota}</p>
          </div>
          <div className="text-[11px] text-[#8A9290] pt-1">Fonte: {drug.fonte}</div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("farmaco"); // 'farmaco' | 'sintoma'
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [selectedSymptom, setSelectedSymptom] = useState(null);

  const filteredDrugs = useMemo(() => {
    if (!query.trim()) return DRUGS;
    const q = query.trim().toLowerCase();
    return DRUGS.filter((d) => d.name.toLowerCase().includes(q) || d.classe.toLowerCase().includes(q));
  }, [query]);

  const filteredSymptoms = useMemo(() => {
    if (!query.trim()) return SYMPTOMS;
    const q = query.trim().toLowerCase();
    return SYMPTOMS.filter((s) => s.label.toLowerCase().includes(q));
  }, [query]);

  const symptomDrugs = selectedSymptom
    ? selectedSymptom.drugIds.map((id) => DRUGS.find((d) => d.id === id)).filter(Boolean)
    : [];

  return (
    <div className="min-h-screen bg-[#F4F6F5]">
      <div className="max-w-md mx-auto px-4 pt-6 pb-16">
        {/* Header */}
        <div className="mb-5">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-[#5C8A7A] mb-1">
            Apoio à decisão · Balcão
          </div>
          <h1 className="text-[22px] font-bold text-[#16221F] leading-tight">
            Gravidez &amp; Amamentação
          </h1>
        </div>

        {/* Mode toggle */}
        <div className="flex rounded-lg bg-[#E7EBE9] p-1 mb-4">
          <button
            onClick={() => { setMode("farmaco"); setQuery(""); setSelectedSymptom(null); }}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-md py-2 text-[13px] font-semibold transition-colors ${
              mode === "farmaco" ? "bg-white text-[#16221F] shadow-sm" : "text-[#6B7573]"
            }`}
          >
            <Pill size={15} /> Fármaco
          </button>
          <button
            onClick={() => { setMode("sintoma"); setQuery(""); setSelectedSymptom(null); }}
            className={`flex-1 flex items-center justify-center gap-1.5 rounded-md py-2 text-[13px] font-semibold transition-colors ${
              mode === "sintoma" ? "bg-white text-[#16221F] shadow-sm" : "text-[#6B7573]"
            }`}
          >
            <Stethoscope size={15} /> Sintoma
          </button>
        </div>

        {/* Search */}
        {!selectedSymptom && (
          <div className="relative mb-4">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A9290]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={mode === "farmaco" ? "Pesquisar fármaco..." : "Pesquisar sintoma..."}
              className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#DDE2E1] bg-white text-[14px] text-[#16221F] placeholder:text-[#A6ACAA] focus:outline-none focus:ring-2 focus:ring-[#5C8A7A]/40"
            />
          </div>
        )}

        {/* Legend */}
        {!selectedSymptom && (
          <div className="flex gap-3 mb-4 text-[11px] text-[#6B7573]">
            {Object.entries(RATING_META).map(([k, v]) => (
              <div key={k} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: v.color }} />
                {v.label}
              </div>
            ))}
          </div>
        )}

        {/* FARMACO MODE */}
        {mode === "farmaco" && (
          <div className="space-y-2.5">
            {filteredDrugs.length === 0 && (
              <div className="text-[13px] text-[#8A9290] text-center py-8">Nenhum fármaco encontrado.</div>
            )}
            {filteredDrugs.map((drug) => (
              <DrugCard
                key={drug.id}
                drug={drug}
                expanded={expandedId === drug.id}
                onToggle={() => setExpandedId(expandedId === drug.id ? null : drug.id)}
              />
            ))}
          </div>
        )}

        {/* SINTOMA MODE */}
        {mode === "sintoma" && !selectedSymptom && (
          <div className="space-y-2">
            {filteredSymptoms.length === 0 && (
              <div className="text-[13px] text-[#8A9290] text-center py-8">Nenhum sintoma encontrado.</div>
            )}
            {filteredSymptoms.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSymptom(s)}
                className="w-full text-left px-4 py-3 rounded-xl border border-[#DDE2E1] bg-white text-[14px] font-medium text-[#16221F] hover:border-[#5C8A7A]/50 transition-colors"
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {mode === "sintoma" && selectedSymptom && (
          <div>
            <button
              onClick={() => setSelectedSymptom(null)}
              className="text-[13px] font-medium text-[#5C8A7A] mb-3"
            >
              ← Voltar aos sintomas
            </button>
            <div className="rounded-xl bg-[#EEF3F1] border border-[#DCE5E1] px-4 py-3 mb-4 flex gap-2.5">
              <TriangleAlert size={16} className="text-[#5C8A7A] shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-[14px] text-[#16221F] mb-0.5">{selectedSymptom.label}</div>
                <p className="text-[13px] text-[#2A3532] leading-snug">{selectedSymptom.nota}</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {symptomDrugs.map((drug) => (
                <DrugCard
                  key={drug.id}
                  drug={drug}
                  expanded={expandedId === drug.id}
                  onToggle={() => setExpandedId(expandedId === drug.id ? null : drug.id)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="text-[11px] text-[#A6ACAA] text-center mt-8 leading-relaxed">
          Ferramenta de apoio à decisão para profissionais de saúde.<br />
          Classificações baseadas em e-lactancia, Briggs e LactMed — confirmar sempre em caso de dúvida clínica.
        </div>
      </div>
    </div>
  );
}
