"use client";

import { useEffect, useState } from "react";
import Panel from "@/components/stage/Panel";
import { Grid, Numbers } from "@/components/stage/kit";
import { Chip, Choose, Label, Segments, Swatches, Switch, Take, linkWith, readHash } from "@/components/play/kit";
import { PAINTS } from "@/components/play/paint";
import { MAPNOTE, MEASURES, STATES, breaks, byName, measure, ranked, short, together, type MeasureId } from "@/lib/state-play";
import Card from "./Card";
import Duel from "./Duel";
import Rules from "./Rules";
import Stage, { type View } from "./Stage";

const VIEWS: [View, string][] = [["map", "Map"], ["rank", "Ranking"], ["pair", "Two measures"]];
const strength = (r: number) => { const a = Math.abs(r); return a < 0.2 ? "hardly any link" : a < 0.4 ? "a weak link" : a < 0.7 ? "a fair link" : "a strong link"; };

export default function CompareStates() {
  const [id, setId] = useState<MeasureId>("income"), [id2, setId2] = useState<MeasureId>("bill"), [view, setView] = useState<View>("map"), [paint, setPaint] = useState("gulal"), [name, setName] = useState("Maharashtra"), [hide, setHide] = useState(false), [left, setLeft] = useState("");
  useEffect(() => {
    const read = () => {
      const h = readHash(), ok = (v: string | null) => MEASURES.some((m) => m.id === v), v = h.get("v");
      if (ok(h.get("m"))) setId(h.get("m") as MeasureId);
      if (ok(h.get("n"))) setId2(h.get("n") as MeasureId);
      if (VIEWS.some((x) => x[0] === v)) setView(v as View);
      if (PAINTS.some((p) => p.id === h.get("c"))) setPaint(h.get("c")!);
      if (byName.has(h.get("s") ?? "")) setName(h.get("s")!);
      if (h.has("m")) setHide(h.get("t") === "1");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const m = measure(id), m2 = measure(id2 === id ? (id === "bill" ? "income" : "bill") : id2), th = PAINTS.find((p) => p.id === paint)!;
  const list = STATES.filter((s) => !(hide && s.ut)), order = ranked(m, list), cut = breaks(m);
  const choose = (v: MeasureId) => { if (v === m2.id) setId2(id); setId(v); };
  const pick = (n: string) => { setName(n); setLeft(n); };
  const kin = m.parts?.includes(m2.id) || m2.parts?.includes(m.id) || (m.parts && m2.parts && m.parts.some((x) => m2.parts!.includes(x)));
  const r = together(m, m2, list);
  const surprise = () => {
    const any = <X,>(a: readonly X[]) => a[Math.floor(Math.random() * a.length)], a = any(MEASURES), b = any(MEASURES.filter((x) => x.id !== a.id));
    setId(a.id); setId2(b.id); setView(any(VIEWS.filter((x) => x[0] !== view))[0]); setPaint(any(PAINTS.filter((x) => x.id !== paint)).id); setName(any(STATES).name);
  };
  const title = view === "pair" ? `${m.name} against ${m2.name.charAt(0).toLowerCase()}${m2.name.slice(1)}` : m.head(order[0], order[order.length - 1]);
  const deck = view === "pair" ? `Each circle is a state. A bigger circle means more people. ${kin ? "One of these measures is worked out from the other, or both share a part, so some link is built in." : `Across these ${list.filter((s) => m.get(s) !== null && m2.get(s) !== null).length} places there is ${strength(r)} between the two${Math.abs(r) >= 0.2 ? `. States higher on one tend to be ${r > 0 ? "higher" : "lower"} on the other` : ""}. A link is not a cause.`}` : `${m.deck} Tap any state to see all of its numbers.`;

  return (
    <Grid>
      <Panel theme={th} className="lg:col-span-12 transition-colors duration-500" headClass="max-w-[60ch]" deckClass="max-w-[90ch]" title={title} deck={deck} source={`${Array.from(new Set([...m.src.split(". "), ...(view === "pair" ? m2.src.split(". ") : [])])).join(". ")}. ${view === "map" ? MAPNOTE : ""}`} note={view === "pair" && (m.log || m2.log) ? "Some scales multiply at each step, so that small and large states both fit." : undefined}>
        <div data-nopic className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-6">
          <Segments label="How to show it" items={VIEWS} v={view} set={setView} th={th} />
          <Switch th={th} on={hide} set={setHide}>States only</Switch>
          <Chip th={th} onClick={surprise}>Surprise me</Chip>
        </div>
        <div data-pic-cols="minmax(0,1fr) 340px" className="grid lg:grid-cols-[208px_minmax(0,1fr)_286px] gap-x-8 gap-y-7 items-start">
          <div data-nopic className="space-y-6 min-w-0">
            <div>
              <Label th={th}>{view === "pair" ? "Across" : "Show"}</Label>
              <div className="flex lg:flex-col lg:items-start gap-2 overflow-x-auto clip-ok -mx-5 px-5 pb-1 lg:mx-0 lg:px-0 lg:overflow-visible">{MEASURES.map((x) => <Chip key={x.id} th={th} on={x.id === id} onClick={() => choose(x.id)}>{x.id === "days" ? "Days of income" : x.name}</Chip>)}</div>
            </div>
            {view === "pair" && <div><Label th={th}>Up</Label><Choose id="cs-second" label="Second measure" v={m2.id} set={(v) => setId2(v as MeasureId)} th={th} items={MEASURES.filter((x) => x.id !== id).map((x) => [x.id, x.name])} /></div>}
            <div><Label th={th}>Colours</Label><Swatches v={paint} set={setPaint} th={th} /></div>
          </div>
          <div className="min-w-0">
            <Stage view={view} m={m} m2={m2} paint={th} hide={hide} picked={name} pick={pick} />
            <div className="mt-6 max-w-[560px] mx-auto">
              <div className="flex gap-[2px]">{th.ramp.map((c, i) => <span key={i} className="h-3 flex-1 first:rounded-l-full last:rounded-r-full" style={{ background: c, transition: "background .5s" }} />)}</div>
              <div className="relative h-5 mt-1.5 font-plex text-[13px] leading-5">{cut.map((v, i) => <span key={i} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(i + 1) * 20}%` }}>{m.tick(v).replace("Rs ", "")}</span>)}</div>
              <div className="flex justify-between font-plex text-[13px] leading-5" style={{ color: th.soft }}><span>{m.low}</span><span>{m.high}</span></div>
            </div>
          </div>
          <Card name={name} set={pick} paint={th} on={id} setMeasure={choose} />
        </div>
        <Take th={th} name={`sankhyaiq-states-${id}`} title={`${title} | SankhyaIQ`} link={() => linkWith({ m: id, v: view, ...(view === "pair" ? { n: m2.id } : {}), c: paint, s: name, ...(hide ? { t: "1" } : {}) })} />
      </Panel>

      <Duel paired={left} />
      <Rules />

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note="Population is the government's projection for 1 March 2026. Income is for 2024-25. The power bill is for 300 units a month before subsidy. A blank means the source has no figure."
          columns={["State or territory", ...MEASURES.map((x) => x.name)]}
          rows={STATES.map((s) => [short(s.name), ...MEASURES.map((x) => { const v = x.get(s); return v === null ? "" : x.id === "people" ? v : x.show(v).replace(/ per sq km| sq km| days/, ""); })])}
        />
      </div>
    </Grid>
  );
}
