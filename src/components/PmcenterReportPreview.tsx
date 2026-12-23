import { useRef, useState, type PointerEvent } from 'react';
import { pmcenterReports } from '../data/pmcenterReports';

type ReportProps = {
  id: keyof typeof pmcenterReports;
  title: string;
  english: boolean;
};

export function PmcenterReportPreview({ id, title, english }: ReportProps) {
  const [active, setActive] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  function resetPosition() {
    panel.current?.style.removeProperty('--preview-x');
    panel.current?.style.removeProperty('--preview-y');
  }

  function followPointer(event: PointerEvent<HTMLButtonElement>) {
    const host = panel.current;
    const screen = host?.offsetParent;
    if (!host || !screen || event.pointerType === 'touch') return;
    const bounds = screen.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const width = bounds.width * 0.44;
    const height = width * 424 / 560;
    const left = x + width + 24 <= bounds.width ? x + 16 : x - width - 16;
    const top = Math.max(8, Math.min(y - height / 2, bounds.height - height - 8));
    host.style.setProperty('--preview-x', (left + width / 2) / bounds.width * 100 + '%');
    host.style.setProperty('--preview-y', (top + height / 2) / bounds.height * 100 + '%');
  }

  const [columns, ...rows] = pmcenterReports[id];
  const row = active === null ? null : rows[active];
  const issue = id === 'issues';

  return (
    <div ref={panel} className="bg-[#f5f8fd]">
      <div className="relative aspect-[1015/720]">
        <img
          src={`/images/carousel/pmcenter/${id}.svg`}
          alt={english ? `Example screen in Thai — ${title}` : `ภาพจำลองหน้าจอ${title}`}
          width={1015}
          height={720}
          className="block w-full"
        />
        {/* Table bounds in the cropped SVG viewBox, including its -4px translation. */}
        <div className="absolute grid grid-rows-3" style={{
          left: '6.897%', width: '86.207%', top: '51.11%', height: '35%',
        }}>
          {rows.map((record, i) => (
            <button
              key={record[0]}
              type="button"
              className="cursor-zoom-in rounded-md hover:bg-blue-500/5 focus-visible:outline-blue-600"
              aria-label={record.join(' · ')}
              onPointerEnter={event => {
                if (event.pointerType === 'touch') return;
                followPointer(event);
                setActive(i);
              }}
              onPointerMove={followPointer}
              onPointerLeave={event => {
                resetPosition();
                if (event.pointerType !== 'touch') setActive(null);
              }}
              onFocus={event => { if (event.currentTarget.matches(':focus-visible')) { resetPosition(); setActive(i); } }}
              onBlur={() => setActive(null)}
              onKeyDown={event => { if (event.key === 'Escape') setActive(null); }}
              onClick={event => {
                if (event.detail === 0 || !window.matchMedia('(hover: hover)').matches) {
                  setActive(current => current === i ? null : i);
                }
              }}
            />
          ))}
        </div>
      </div>
      {row && (
        <svg
          role="img"
          aria-label={row.join(' · ')}
          viewBox="0 0 560 424"
          className="pointer-events-none absolute top-1/2 left-1/2 z-10 max-h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 drop-shadow-xl sm:w-[44%] sm:left-[var(--preview-x,50%)] sm:top-[var(--preview-y,50%)]"
          fill="#1e293b"
          lang="th"
        >
          <rect x="1" y="1" width="558" height="422" rx="16" fill="white" stroke="#dbe4ef" />
          <path d="M1 79H559" stroke="#e2e8f0" />
          <text x="28" y="36" fontSize="22" fontWeight="700">{issue ? 'รายละเอียดแจ้งปัญหา' : title}</text>
          <text x="28" y="61" fontSize="15" fill="#64748b">PMCENTER · {row[0]}</text>
          <text x="28" y="119" fontSize="17" fill="#64748b">{columns[3]}</text>
          <rect x="350" y="92" width="182" height="38" rx="19" fill="#eff6ff" />
          <text x="441" y="117" textAnchor="middle" fontSize="17" fontWeight="600" fill="#155be4">{row[3]}</text>
          <circle cx="39" cy="168" r="10" fill="#dbeafe" stroke="#3b82f6" />
          <path d="M39 179V385" stroke="#dbe4ef" strokeWidth="2" />
          <text x="68" y="175" fontSize="19" fontWeight="700">{issue ? 'สร้างคำร้อง' : 'รายละเอียดรายการ'}</text>
          <rect x="66" y="192" width="466" height="200" rx="12" fill="#f7f9fc" />
          {columns.slice(0, 3).map((column, i) => (
            <g key={column} transform={`translate(88 ${234 + i * 63})`}>
              <text fontSize="17" fill="#64748b">{column}</text>
              <text x="180" fontSize="19" fontWeight="600">{row[i]}</text>
              {i < 2 && <path d="M0 22H420" stroke="#e2e8f0" />}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
