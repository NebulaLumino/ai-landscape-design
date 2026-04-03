"use client";
import { useState } from "react";

const ACCENT_TEXT = "text-teal-400";
const ACCENT_BG = "bg-teal-500";
const ACCENT_BG_HOVER = "hover:bg-teal-600";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>{children}</div>;
}
function Select({ id, children, value, onChange }: { id: string; children: React.ReactNode; value: string; onChange: (v: string) => void }) {
  return <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500">{children}</select>;
}
function Input({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <input id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500" />;
}
function Textarea({ id, value, onChange, placeholder }: { id: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return <textarea id={id} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 resize-none" />;
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const [lotSize, setLotSize] = useState("");
  const [climateZone, setClimateZone] = useState("6");
  const [sunExposure, setSunExposure] = useState("full sun");
  const [budgetTier, setBudgetTier] = useState("mid-range");
  const [maintenance, setMaintenance] = useState("moderate");
  const [kidsPets, setKidsPets] = useState("none");
  const [outdoorGoals, setOutdoorGoals] = useState("entertaining");
  const [irrigation, setIrrigation] = useState("manual");
  const [existingFeatures, setExistingFeatures] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setOutput(""); setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lotSize, climateZone, sunExposure, budgetTier, maintenance, kidsPets, outdoorGoals, irrigation, existingFeatures }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">🌿 AI Landscape Design & Outdoor Living Plan Generator</h1>
          <p className="text-gray-400 text-sm">Generate landscape design plans with plant selection and hardscape layouts</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${ACCENT_TEXT} border-b border-gray-800 pb-2`}>Landscape Configuration</h2>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Lot Size (sq ft)"><Input id="lotSize" value={lotSize} onChange={setLotSize} placeholder="e.g. 8000" /></Field>
              <Field label="USDA Climate Zone">
                <Select id="climateZone" value={climateZone} onChange={setClimateZone}>
                  <option value="1">Zone 1 (Coldest)</option><option value="2">Zone 2</option>
                  <option value="3">Zone 3</option><option value="4">Zone 4</option>
                  <option value="5">Zone 5</option><option value="6">Zone 6</option>
                  <option value="7">Zone 7</option><option value="8">Zone 8</option>
                  <option value="9">Zone 9</option><option value="10">Zone 10</option>
                  <option value="11">Zone 11 (Warmest)</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Sun Exposure">
                <Select id="sunExposure" value={sunExposure} onChange={setSunExposure}>
                  <option value="full sun">Full Sun (6+ hrs)</option>
                  <option value="part sun">Part Sun (3-6 hrs)</option>
                  <option value="part shade">Part Shade (1-3 hrs)</option>
                  <option value="full shade">Full Shade</option>
                  <option value="mixed">Mixed</option>
                </Select>
              </Field>
              <Field label="Maintenance Preference">
                <Select id="maintenance" value={maintenance} onChange={setMaintenance}>
                  <option value="low">Low (native/drought-tolerant)</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High (show garden)</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Budget Tier">
                <Select id="budgetTier" value={budgetTier} onChange={setBudgetTier}>
                  <option value="economy">Economy</option>
                  <option value="mid-range">Mid-Range</option>
                  <option value="premium">Premium</option>
                  <option value="luxury">Luxury</option>
                </Select>
              </Field>
              <Field label="Kids/Pets">
                <Select id="kidsPets" value={kidsPets} onChange={setKidsPets}>
                  <option value="none">None</option>
                  <option value="dogs">Dogs</option>
                  <option value="cats">Cats</option>
                  <option value="children">Young Children</option>
                  <option value="all">Children + Pets</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Outdoor Living Goals">
                <Select id="outdoorGoals" value={outdoorGoals} onChange={setOutdoorGoals}>
                  <option value="entertaining">Entertaining/Dining</option>
                  <option value="play">Play Area</option>
                  <option value="relaxation">Relaxation/Retreat</option>
                  <option value="edible">Edible Garden</option>
                  <option value="wildlife">Wildlife Habitat</option>
                  <option value="pool">Pool/Pond</option>
                </Select>
              </Field>
              <Field label="Irrigation Available">
                <Select id="irrigation" value={irrigation} onChange={setIrrigation}>
                  <option value="manual">Manual (hose/watering can)</option>
                  <option value="drip">Drip System</option>
                  <option value="sprinkler">Sprinkler System</option>
                  <option value="smart irrigation">Smart Irrigation</option>
                </Select>
              </Field>
            </div>

            <Field label="Existing Features to Preserve"><Textarea id="existingFeatures" value={existingFeatures} onChange={setExistingFeatures} placeholder="e.g. mature oak tree, existing patio, drainage swale" /></Field>

            <button type="submit" disabled={loading}
              className={`w-full ${ACCENT_BG} ${ACCENT_BG_HOVER} text-white font-semibold py-2.5 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}>
              {loading ? "Generating Landscape Plan..." : "Generate Landscape Design"}
            </button>
          </form>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className={`text-lg font-semibold ${ACCENT_TEXT} border-b border-gray-800 pb-2 mb-4`}>Generated Output</h2>
            {error && <div className="text-red-400 text-sm bg-red-950/30 border border-red-900/50 rounded-lg p-3">{error}</div>}
            {loading && <div className="flex items-center gap-3 text-gray-400 text-sm"><span className="animate-spin inline-block w-4 h-4 border-2 border-teal-500 border-t-transparent rounded-full"></span>Generating your landscape plan...</div>}
            {!loading && !output && !error && <p className="text-gray-500 text-sm italic">Your generated landscape design will appear here.</p>}
            {output && <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-950/50 rounded-lg p-4 max-h-[600px] overflow-y-auto">{output}</pre>}
          </div>
        </div>
      </div>
    </div>
  );
}
