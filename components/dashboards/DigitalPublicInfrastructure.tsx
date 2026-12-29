import data from "@/data/dpi.json";
import Panel from "@/components/stage/Panel";
import { T } from "@/components/stage/themes";
import { At, Bands, Big, Grid, Mid, Name, Numbers, Plot, Small, Stroke, area, fmt, line, mLong, mShort, rnd, scale } from "@/components/stage/kit";

const get = (id: string) => data.series.find((s) => s.id === id)!.points as [string, number][];
const vol = get("upi-volume"), val = get("upi-value"), fv = get("fastag-volume"), fr = get("fastag-value");
const n = vol.length, now = vol[n - 1], first = vol[0];
const days = new Date(+now[0].slice(0, 4), +now[0].slice(5), 0).getDate();
const perSec = (now[1] * 1e9) / (days * 86400);
// 1 lakh crore is 1e12.
const ticket = vol.map(([m, v], i) => [m, (val[i][1] * 1e12) / (v * 1e9)] as [string, number]);
const NPCI = "NPCI figures via The Hawk, MediaNama, Business Standard and Dataful.";
const NETC = "NETC data via Dataful, Business Standard and Elets BFSI.";
const PER = 20;

// A block that looks like a payment code. The number of lit squares is the data.
function Code() {
  const N = 33, lit = Math.round(perSec / PER);
  const eye = (x: number, y: number) => [[0, 0], [N - 7, 0], [0, N - 7]].some(([a, b]) => x >= a - 1 && x <= a + 7 && y >= b - 1 && y <= b + 7);
  const free: [number, number][] = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!eye(x, y)) free.push([x, y]);
  const on = free.map((p, i) => ({ p, r: rnd(i + 7) })).sort((a, b) => a.r - b.r).slice(0, lit);
  const C = ["#12263f", "#12263f", "#12263f", "#2360d8", "#ea580c"];
  return (
    <svg viewBox="-2 -2 37 37" className="w-full h-auto rounded-[14px] bg-white" role="img" aria-label={`${lit} squares, each ${PER} payments a second`} data-tip={`${fmt(perSec, 0)}|UPI payments a second|Average for ${mLong(now[0])}`}>
      {on.map(({ p, r }, i) => <rect key={i} x={p[0] + 0.06} y={p[1] + 0.06} width={0.88} height={0.88} rx={0.24} fill={C[Math.floor(r * 997) % 5]} />)}
      {[[0, 0], [N - 7, 0], [0, N - 7]].map(([a, b]) => <g key={`${a}-${b}`}><rect x={a + 0.5} y={b + 0.5} width={6} height={6} rx={1.4} fill="none" stroke="#12263f" /><rect x={a + 2} y={b + 2} width={3} height={3} rx={0.8} fill="#ea580c" /></g>)}
    </svg>
  );
}

const CAR = "M1 12c0-3 2-4 5-4.500L10 2c1-1.500 2-2 4-2h8c2 0 3 .5 4 2l4 5.500c4 .5 6 1.500 6 4.500v4H1Z";
// One car for 25 million payments. The last car is cut to the exact share.
function Lane({ v, i, per, className }: { v: number; i: number; per: number; className: string }) {
  const cars = v / 25, rows = Math.ceil(16 / per);
  return (
    <svg viewBox={`0 0 ${per * 40} ${rows * 26}`} className={`w-full h-auto ${className}`} aria-hidden>
      {Array.from({ length: Math.ceil(cars) }, (_, k) => {
        const part = Math.min(1, cars - k), id = `lane-${per}-${i}`;
        return (
          <g key={k} transform={`translate(${(k % per) * 40 + 2} ${Math.floor(k / per) * 26 + 3})`}>
            {part < 1 && <clipPath id={id}><rect x="0" y="-2" width={37 * part} height="24" /></clipPath>}
            <g clipPath={part < 1 ? `url(#${id})` : undefined}><path d={CAR} fill={["#ea580c", "#0b8f63", "#f8b48a", "#2360d8"][(k + i) % 4]} /><circle cx="9" cy="16.500" r="3.500" fill="#ffffff" /><circle cx="28" cy="16.500" r="3.500" fill="#ffffff" /></g>
          </g>
        );
      })}
    </svg>
  );
}

export default function DigitalPublicInfrastructure() {
  const x = scale(0, n - 1, 2, 98);
  const y = scale(0, 26, 100, 0);
  const pts = vol.map(([, v], i) => [x(i), y(v)] as [number, number]);
  const yt = scale(1100, 1400, 92, 6);
  const tk = ticket.map(([, v], i) => [x(i), yt(v)] as [number, number]);
  const peak = vol.reduce((a, b) => (b[1] > a[1] ? b : a));
  const up = (now[1] / first[1] - 1) * 100, upv = (val[n - 1][1] / val[0][1] - 1) * 100;
  const fl = fv[fv.length - 1], frl = fr[fr.length - 1];
  const toll = (frl[1] * 1e7) / (fl[1] * 1e6);
  return (
    <Grid>
      <Panel
        className="lg:col-span-12"
        headClass="max-w-[30ch]"
        theme={T.lagoon}
        title={`Every second, India makes about ${fmt(Math.round(perSec / 100) * 100)} UPI payments`}
        deck={`${mLong(now[0])} averaged over the month. Each small square in the block is ${PER} payments in a single second. It only looks like a payment code. It will not scan.`}
        source={NPCI}
        note={`Worked out by SankhyaIQ: ${fmt(now[1], 2)} billion payments divided by the seconds in ${days} days.`}
      >
        <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 lg:gap-14 items-center">
          <div className="max-w-[460px] w-full"><Code /></div>
          <div className="space-y-8">
            <div><Big>{fmt(now[1], 1)} bn</Big><p className="font-playfair text-[26px] leading-[30px] mt-3">payments in the month</p><Small className="mt-1">Up {fmt(up, 1)}% on {mLong(first[0])}</Small></div>
            <div><Mid>₹{fmt(val[n - 1][1], 1)} lakh crore</Mid><Name className="mt-1">moved in the month</Name><Small>Up {fmt(upv, 1)}% on {mLong(val[0][0])}</Small></div>
          </div>
        </div>
      </Panel>

      <Panel
        className="lg:col-span-7"
        theme={T.plum}
        title={`${mLong(peak[0])} set the high at ${fmt(peak[1], 1)} billion`}
        headClass="max-w-[26ch]"
        deck="UPI payments by month, in billions."
        source={NPCI}
        note="These are secondary reports. The NPCI site blocks automated reading."
      >
        <Plot
          className="h-[270px] sm:h-[350px] mb-8"
          label="UPI payments by month"
          svg={<><path d={area(pts)} fill="#ea580c" /><Stroke d={line(pts)} c="#12263f" w={4} /></>}
        >
          <At x={x(vol.indexOf(peak))} y={y(peak[1])} className="w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f8b48a] ring-[3px] ring-white" />
          <Bands colour="#12263f" items={vol.map(([m, v], i) => ({ x: x(i), tip: `${fmt(v, 2)} billion|${mLong(m)}|₹${fmt(val[i][1], 2)} lakh crore` }))} />
          {[0, 4, 8, 12].map((i) => <At key={i} x={x(i)} y={100} className={`${i === 12 ? "-translate-x-full" : i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px] whitespace-nowrap`}>{mShort(vol[i][0])}</At>)}
        </Plot>
      </Panel>

      <Panel
        className="lg:col-span-5"
        theme={T.marigold}
        title={`The average payment is ₹${fmt(ticket[n - 1][1], 0)}`}
        deck={`Value divided by the number of payments. It was ₹${fmt(ticket[0][1], 0)} in ${mLong(first[0])}.`}
        source={NPCI}
        note="Worked out by SankhyaIQ. The scale runs from ₹1,100 to ₹1,400."
      >
        <Plot className="h-[270px] sm:h-[350px] mb-8" label="Average UPI payment by month" svg={<><path d={area(tk)} fill="#a63c05" fillOpacity={0.9} /><Stroke d={line(tk)} c="#e8edf3" w={4} /></>}>
          <Bands colour="#e8edf3" items={ticket.map(([m, v], i) => ({ x: x(i), tip: `₹${fmt(v, 0)}|Average payment|${mLong(m)}` }))} />
          {[0, 6, 12].map((i) => <At key={i} x={x(i)} y={100} className={`${i === 12 ? "-translate-x-full" : i ? "-translate-x-1/2" : ""} pt-2 font-plex text-[13px] whitespace-nowrap`}>{mShort(vol[i][0])}</At>)}
        </Plot>
      </Panel>

      <Panel
        className="lg:col-span-12"
        headClass="max-w-[36ch]"
        theme={T.forest}
        title={`${fmt(fl[1], 0)} million toll payments a month, at about ₹${fmt(toll, 0)} each`}
        deck={`FASTag payments by month. Each lane is one month and each car is 25 million payments. ${mLong(fl[0])} is the latest.`}
        source={NETC}
        note="The average toll is worked out by SankhyaIQ from value and volume. November 2026 could not be confirmed when checked."
      >
        <ul>
          {fv.map(([m, v], i) => (
            <li key={m} className="flex items-center gap-3 border-b-2 border-dashed border-[#0b8f63] py-1.5" data-tip={`${fmt(v, 1)} million|FASTag, ${mLong(m)}|₹${fmt(fr[i][1], 0)} crore`}>
              <span className="font-plex text-[13px] w-[52px] shrink-0">{mShort(m)}</span>
              <span className="flex-1 min-w-0"><Lane v={v} i={i} per={16} className="hidden sm:block" /><Lane v={v} i={i} per={8} className="sm:hidden" /></span>
              <span className="font-playfair text-[22px] w-[46px] text-right shrink-0">{fmt(v, 0)}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="lg:col-span-12 pt-4">
        <Numbers
          note={`UPI in billion payments and lakh crore rupees. FASTag in million payments and crore rupees. Left out for lack of monthly values: ${data.dropped.join(". ")}.`}
          columns={["Month", "UPI payments", "UPI value", "Average payment", "FASTag payments", "FASTag value"]}
          rows={vol.map(([m, v], i) => { const k = fv.findIndex((f) => f[0] === m); return [mLong(m), fmt(v, 2), fmt(val[i][1], 2), `₹${fmt(ticket[i][1], 0)}`, k < 0 ? "Not available" : fmt(fv[k][1], 2), k < 0 ? "Not available" : fmt(fr[k][1], 0)]; }).reverse()}
        />
      </div>
    </Grid>
  );
}
