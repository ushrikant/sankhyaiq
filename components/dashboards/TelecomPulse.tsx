import data from "@/data/telecom.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { At, Bands, Field, Grid, Mid, Name, Numbers, Plot, Small, Stroke, area, fmt, line, mLong, mShort, scale } from "@/components/stage/kit";

const M = data.months;
const n = M.length;
const now = M[n - 1];
const BI = M.findIndex((m) => m.m === "2025-12");
const SRC = "TRAI monthly subscription reports and press releases.";
const JUMP = "From December 2025 the total also counts machine to machine connections. The jump that month is a change in what is counted, not growth.";
const x = scale(0, n - 1, 2, 98);
const COL: Record<string, string> = { "Reliance Jio": "#1f6bff", "Bharti Airtel": "#ff4d5e", "Vodafone Idea": "#ffd23f", BSNL: "#5ee0a0" };
const SIM = "M2 0h11l7 7v19a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z";

export default function TelecomPulse() {
  const all = data.operators.items;
  const sum = all.reduce((a, b) => a + b.subs, 0);
  const ops = all.filter((o) => o.name !== "MTNL").map((o) => ({ ...o, share: (o.subs / sum) * 100 }));
  // Whole cards that add up to 100, largest remainder first.
  const base = ops.map((o) => Math.floor(o.share));
  const rest = 100 - base.reduce((a, b) => a + b, 0);
  ops.map((o, i) => ({ i, r: o.share % 1 })).sort((a, b) => b.r - a.r).slice(0, rest).forEach((o) => (base[o.i] += 1));
  const cards = ops.flatMap((o, i) => Array(base[i]).fill(o.name) as string[]);
  const y = scale(1150, 1400, 100, 0);
  const pts = M.map((m, i) => [x(i), y(m.total)] as [number, number]);
  const amax = Math.max(...M.map((m) => m.wireless_net_add));
  const best = M.reduce((a, b) => (b.wireless_net_add > a.wireless_net_add ? b : a));
  const lines = Math.round(now.wireless / now.wireline);
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[32ch]"
        theme={T.space}
        title={`Two operators hold ${base[0] + base[1]} of every 100 mobile connections`}
        deck={`If India had only 100 SIM cards, this is who would have issued them. Wireless subscribers, ${mLong(data.operators.month)}.`}
        source={`${SRC} Operator figures are from TelecomLead and TelecomTalk coverage of the release.`}
        note="MTNL has 0.14 million subscribers, too few for a card. The operator figures add up to slightly less than the TRAI wireless total."
      >
        <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-10 items-center">
          <div>
            <Field n={100} cols={20} d={SIM} gw={20} gh={28} pad={1.22} className="w-full h-auto hidden sm:block" label={ops.map((o, i) => `${o.name} ${base[i]}`).join(", ")} fill={(i) => COL[cards[i]]} tip={(i) => { const o = ops.find((k) => k.name === cards[i])!; return `${fmt(o.share, 1)}%|${o.name}|${fmt(o.subs, 1)} million subscribers`; }} />
            <Field n={100} cols={10} d={SIM} gw={20} gh={28} pad={1.22} className="w-full h-auto sm:hidden" label="100 SIM cards by operator" fill={(i) => COL[cards[i]]} />
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-1 gap-5">
            {ops.map((o, i) => (
              <li key={o.name} className="flex items-center gap-4">
                <span className="w-[52px] h-[72px] rounded-[6px] grid place-items-center font-playfair text-[30px] text-[#0b0d2e]" style={{ background: COL[o.name], clipPath: "polygon(0 0,68% 0,100% 22%,100% 100%,0 100%)" }}>{base[i]}</span>
                <span><Name>{o.name}</Name><Small c="#c3c8ec">{fmt(o.subs, 1)} million</Small></span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.petal}
        title={`${fmt(now.total / 1000, 2)} billion connections`}
        deck="All telephone connections by month, in millions. The two colours are two ways of counting."
        source={SRC}
        note={`${JUMP} The scale starts at 1,150 million.`}
      >
        <Plot
          className="h-[280px] sm:h-[340px] mb-8"
          label="Total connections by month"
          svg={
            <>
              <path d={area(pts.slice(0, BI))} fill="#1438c8" />
              <path d={area(pts.slice(BI))} fill="#e8263c" />
              <Stroke d={line([pts[BI - 1], pts[BI]])} c="#3a0f3f" w={2} dash="3 5" />
            </>
          }
        >
          <At x={3} y={100} className="-translate-y-[58px] text-white whitespace-nowrap"><Name>Without machines</Name><Small>{fmt(M[BI - 1].total, 0)} million, {mShort(M[BI - 1].m)}</Small></At>
          <At x={98} y={100} className="-translate-x-full -translate-y-[58px] text-white text-right whitespace-nowrap"><Name>Machines counted</Name><Small>{fmt(now.total, 0)} million, {mShort(now.m)}</Small></At>
          <Bands colour="#ffffff" items={M.map((m, i) => ({ x: x(i), tip: `${fmt(m.total, 1)} million|${mLong(m.m)}|Mobile ${fmt(m.wireless, 1)}, fixed ${fmt(m.wireline, 1)}` }))} />
          {[0, 6, 12, 18].map((i) => <At key={i} x={x(i)} y={100} className={`${i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px] whitespace-nowrap`}>{mShort(M[i].m)}</At>)}
        </Plot>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.marigold}
        title={`One landline for every ${lines} mobiles`}
        deck={`${fmt(now.wireless, 0)} million mobile connections against ${fmt(now.wireline, 1)} million fixed lines, ${mLong(now.m)}.`}
        source={SRC}
      >
        <svg viewBox="0 0 280 170" className="w-full h-auto" role="img" aria-label={`${lines} mobile phones and one landline`}>
          {Array.from({ length: lines }, (_, i) => {
            const cols = 9;
            return <g key={i} transform={`translate(${(i % cols) * 21} ${Math.floor(i / cols) * 58})`}><rect x="2" y="2" width="16" height="50" rx="3.5" fill="#15135c" /><rect x="4" y="7" width="12" height="36" rx="1" fill="#8adcf0" /><circle cx="10" cy="47.5" r="1.8" fill="#8adcf0" /></g>;
          })}
          <g transform="translate(204 44)" fill="#e8263c"><path d="M4 26C4 8 20 2 36 2s32 6 32 24v6a4 4 0 0 1-4 4H52a4 4 0 0 1-4-4v-6H24v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" /><path d="M16 42h40l12 34a5 5 0 0 1-5 6H9a5 5 0 0 1-5-6Z" /><circle cx="36" cy="60" r="11" fill="#ffb51f" /><circle cx="36" cy="60" r="4" /></g>
        </svg>
        <div className="grid grid-cols-2 gap-6 mt-7">
          <div><Mid>{fmt(now.teledensity, 1)}</Mid><Name>connections per 100 people</Name></div>
          <div><Mid>{fmt(now.broadband / 1000, 2)} bn</Mid><Name>broadband subscribers</Name></div>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="max-w-[34ch]"
        theme={T.mint}
        title={`${fmt(best.wireless_net_add, 1)} million new mobile connections in ${mLong(best.m)}, the best month here`}
        deck="Mobile connections added each month, in millions. Each signal is as tall as the month was strong."
        source={SRC}
        note="As reported by TRAI or worked out from monthly differences. From December 2025 the figures also count machine to machine connections, so earlier months do not compare. Machines made up 2.89 million of the 6.54 million added in November 2026."
      >
        <div className="flex items-end gap-1 sm:gap-2 h-[250px]">
          {M.map((m) => {
            const h = (m.wireless_net_add / amax) * 100;
            return (
              <div key={m.m} className="flex-1 h-full flex flex-col justify-end items-center" data-tip={`${fmt(m.wireless_net_add, 2)} million|Added in ${mLong(m.m)}`}>
                <div className="w-full flex flex-col-reverse gap-[3px]" style={{ height: `${h}%` }}>
                  {Array.from({ length: Math.max(1, Math.round((m.wireless_net_add / amax) * 9)) }, (_, k) => <span key={k} className="flex-1 rounded-[3px]" style={{ background: m === best ? "#ff5d3a" : k % 2 ? "#0f7a58" : "#0c3b2e" }} />)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-1 sm:gap-2 mt-2">{M.map((m, i) => <span key={m.m} className="flex-1 text-center font-plex text-[13px] leading-4 whitespace-nowrap overflow-visible"><span className={i % 5 ? "hidden" : ""}>{mShort(m.m)}</span></span>)}</div>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note={`Millions, except connections per 100 people. ${JUMP} The December 2025 broadband figure is as first released and does not compare with January 2026 onward.`}
          columns={["Month", "Total", "Mobile", "Fixed", "Broadband", "Per 100 people", "Mobile added", "Machines counted"]}
          rows={[...M].reverse().map((m) => [mLong(m.m), fmt(m.total, 2), fmt(m.wireless, 2), fmt(m.wireline, 2), fmt(m.broadband, 2), fmt(m.teledensity, 2), fmt(m.wireless_net_add, 2), m.m >= "2025-12" ? "Yes" : "No"])}
        />
      </div>
    </Grid>
  );
}
