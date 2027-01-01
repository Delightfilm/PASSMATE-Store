import { useState } from "react";
import type { AggregateRow } from "@/supabase/functions/_shared/traffic-aggregate-contract.mjs";

const format = (n?: number) => n?.toLocaleString("ko-KR") ?? "—";
const shortDate = (iso: string) => iso.slice(5).replace("-", ".");

export function VisitTrend({ rows, days, startDate }: { rows: AggregateRow[]; days: number; startDate: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const byDate = new Map(rows.map(row => [row.key, row.metrics]));
  // Keep the calendar spacing even when no measurement was returned for a day.
  const dates = Array.from({ length: days }, (_, i) =>
    new Date(Date.parse(startDate) + i * 86400000).toISOString().slice(0, 10));
  const peak = Math.max(4, ...rows.map(row => row.metrics.pageViews));
  const step = 10 ** Math.floor(Math.log10(peak / 4));
  const max = Math.ceil(peak / (4 * step)) * 4 * step;
  const x = (i: number) => days === 1 ? 50 : 100 * i / (days - 1);
  const y = (n: number) => 100 - 100 * n / max;
  const active = selected === null ? null : byDate.get(dates[selected]);
  return <figure className="ops-traffic">
    <figcaption><span>페이지 조회수</span><span>방문 시작 수</span></figcaption>
    <div className="ops-plot">
      {[0, 1, 2, 3, 4].map(n => <div key={n} className="ops-tick" style={{ top: n * 25 + "%" }}>
        <span>{format(max * (4 - n) / 4)}</span>
      </div>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="ops-blue" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".16"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/>
        </linearGradient></defs>
        {(["pageViews", "visitStarts"] as const).map(key => {
          const paths: string[] = [];
          dates.forEach((date, i) => {
            const row = byDate.get(date);
            if (!row) return;
            const point = x(i) + " " + y(row[key]);
            if (!byDate.has(dates[i - 1])) paths.push("M" + point);
            else paths[paths.length - 1] += " L" + point;
          });
          return <g key={key} className={key}>
            {key === "pageViews" && byDate.size === days &&
              <path d={paths[0] + " V100 H0 Z"} fill="url(#ops-blue)"/>}
            <path d={paths.join(" ")} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </g>;
        })}
      </svg>
      {dates.map((date, i) => {
        const row = byDate.get(date);
        const mark = days === 7 || selected === i || i === days - 1 || !byDate.has(dates[i-1]) || !byDate.has(dates[i+1]);
        return <div key={date} className="ops-day" style={{ left: x(i) + "%" }}>
          {(days === 7 || (i % 6 === 0 && i < 25) || i === days - 1) && <span>{shortDate(date)}</span>}
          {row && mark && <>
            <i className="pageViews" style={{ top: y(row.pageViews) + "%" }} />
            <i className="visitStarts" style={{ top: y(row.visitStarts) + "%" }} />
          </>}
        </div>;
      })}
      {selected !== null && <output aria-hidden="true" style={{ left: Math.max(22, Math.min(78, x(selected))) + "%" }}>
        {shortDate(dates[selected])} · 조회 {format(active?.pageViews)} · 방문 {format(active?.visitStarts)}
      </output>}
      <input type="range" min={0} max={days - 1} value={selected ?? days - 1} aria-label="날짜별 방문 수치"
        aria-valuetext={selected === null ? "날짜를 선택하세요" : dates[selected] + " 조회 " + format(active?.pageViews) + " 방문 " + format(active?.visitStarts)}
        onPointerMove={event => {
          const box = event.currentTarget.getBoundingClientRect();
          setSelected(Math.round(Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)) * (days - 1)));
        }}
        onChange={event => setSelected(Number(event.target.value))}
        onPointerLeave={() => setSelected(null)} onFocus={() => setSelected(n => n ?? days - 1)} onBlur={() => setSelected(null)} />
    </div>
    <details><summary>날짜별 수치 보기</summary>
      <table><thead><tr><th>날짜</th><th>조회수</th><th>방문 시작</th></tr></thead>
        <tbody>{dates.map(date => <tr key={date}><th scope="row">{date}</th>
          <td>{format(byDate.get(date)?.pageViews)}</td><td>{format(byDate.get(date)?.visitStarts)}</td>
        </tr>)}</tbody>
      </table>
    </details>
  </figure>;
}
