import React from 'react';
import type { DiagramId } from '../data/types';

interface PhysicsDiagramProps {
  diagramId: DiagramId;
}

export const PhysicsDiagram: React.FC<PhysicsDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'wave_motion_abcde':
      return (
        <figure className="my-4 rounded-xl border border-sky-200 bg-white p-4">
          <svg
            viewBox="0 0 560 220"
            className="w-full max-w-[540px] mx-auto h-auto"
            role="img"
            aria-label="Đồ thị hình dạng sóng truyền theo chiều dương trục Ox với các điểm A, B, C, D, E"
          >
            {/* Axes */}
            <line x1="50" y1="22" x2="50" y2="198" stroke="#1E293B" strokeWidth="1.75" />
            <polygon points="50,15 45,25 55,25" fill="#1E293B" />
            <text x="60" y="25" fontSize="14" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">
              u
            </text>

            <line x1="40" y1="110" x2="530" y2="110" stroke="#1E293B" strokeWidth="1.75" />
            <polygon points="538,110 528,105 528,115" fill="#1E293B" />
            <text x="530" y="98" fontSize="14" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">
              x
            </text>
            <text x="34" y="115" fontSize="13" fill="#475569" fontFamily="IBM Plex Mono, monospace">
              0
            </text>

            {/* Wave propagation arrow */}
            <line x1="210" y1="24" x2="310" y2="24" stroke="#0284C7" strokeWidth="2" />
            <polygon points="318,24 307,19 307,29" fill="#0284C7" />
            <text x="220" y="16" fontSize="12" fill="#0284C7" fontWeight="600">
              Chiều truyền sóng (+Ox)
            </text>

            {/* Sinusoidal wave: y = 110 - 65 * sin((x - 50) * 2 * pi / 220) */}
            <path
              d="M 50 110 C 80 45, 130 45, 160 110 C 190 175, 240 175, 270 110 C 300 45, 350 45, 380 110 C 410 175, 460 175, 490 110"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.75"
            />

            {/* Points matching Câu 12 in PDF:
                A: slightly left of first crest (rising slope -> goes DOWN)
                B: at crossing x=160 (falling slope -> goes UP)
                C: slightly left of first trough (falling slope -> goes UP)
                D: on rising slope right of trough (goes DOWN)
                E: on falling slope right of 2nd crest (goes UP)
            */}
            {/* A */}
            <circle cx="88" cy="64" r="4.5" fill="#0F172A" />
            <text x="74" y="54" fontSize="14" fontWeight="700" fill="#0F172A">
              A
            </text>
            {/* B */}
            <circle cx="160" cy="110" r="4.5" fill="#0F172A" />
            <text x="167" y="102" fontSize="14" fontWeight="700" fill="#0F172A">
              B
            </text>
            {/* C */}
            <circle cx="200" cy="158" r="4.5" fill="#0F172A" />
            <text x="184" y="175" fontSize="14" fontWeight="700" fill="#0F172A">
              C
            </text>
            {/* D */}
            <circle cx="242" cy="148" r="4.5" fill="#0F172A" />
            <text x="251" y="156" fontSize="14" fontWeight="700" fill="#0F172A">
              D
            </text>
            {/* E */}
            <circle cx="362" cy="79" r="4.5" fill="#0F172A" />
            <text x="372" y="74" fontSize="14" fontWeight="700" fill="#0F172A">
              E
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            Hình dạng sóng truyền theo chiều dương trục Ox tại một thời điểm
          </figcaption>
        </figure>
      );

    case 'tuning_fork_sound':
      return (
        <figure className="my-4 rounded-xl border border-sky-200 bg-white p-4">
          <svg
            viewBox="0 0 560 190"
            className="w-full max-w-[520px] mx-auto h-auto"
            role="img"
            aria-label="Sơ đồ sóng âm phát ra từ âm thoa theo trục x"
          >
            {/* Tuning fork */}
            <path
              d="M 55 30 L 55 100 C 55 118, 95 118, 95 100 L 95 30"
              fill="none"
              stroke="#334155"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line x1="75" y1="114" x2="75" y2="150" stroke="#334155" strokeWidth="7" strokeLinecap="round" />

            {/* Axis x */}
            <line x1="130" y1="145" x2="495" y2="145" stroke="#0F172A" strokeWidth="1.75" />
            <polygon points="505,145 495,140 495,150" fill="#0F172A" />
            <text x="510" y="149" fontSize="14" fontWeight="600" fill="#0F172A" fontFamily="IBM Plex Mono, monospace">
              x (m)
            </text>

            {/* Ticks at 0, 0.30, 0.60, 0.90, 1.2 */}
            {[
              { x: 140, label: '0', compressed: true },
              { x: 225, label: '0,30', compressed: false },
              { x: 310, label: '0,60', compressed: true },
              { x: 395, label: '0,90', compressed: false },
              { x: 480, label: '1,2', compressed: true },
            ].map((tick) => (
              <g key={tick.label}>
                <line x1={tick.x} y1="140" x2={tick.x} y2="150" stroke="#0F172A" strokeWidth="1.5" />
                <text
                  x={tick.x}
                  y="168"
                  fontSize="13"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {tick.label}
                </text>
                {tick.compressed && (
                  <g stroke="#0284C7" strokeWidth="1.4" strokeDasharray="3 3">
                    <line x1={tick.x - 6} y1="28" x2={tick.x - 6} y2="132" />
                    <line x1={tick.x} y1="28" x2={tick.x} y2="132" />
                    <line x1={tick.x + 6} y1="28" x2={tick.x + 6} y2="132" />
                  </g>
                )}
              </g>
            ))}
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            Mô hình sóng âm phát ra từ âm thoa với các lớp không khí nén ở 0 m; 0,60 m và 1,2 m
          </figcaption>
        </figure>
      );

    case 'spring_longitudinal':
      return (
        <figure className="my-4 rounded-xl border border-sky-200 bg-white p-4">
          <svg
            viewBox="0 0 640 200"
            className="w-full max-w-[600px] mx-auto h-auto"
            role="img"
            aria-label="Hình 9.2 Một sóng dọc truyền trên lò xo với các điểm Z, Y, X"
          >
            {/* Hand label */}
            <text x="20" y="34" fontSize="13" fontWeight="600" fill="#0F172A">
              Nguồn dao động
            </text>
            <line x1="25" y1="45" x2="72" y2="45" stroke="#0284C7" strokeWidth="2" />
            <polygon points="20,45 28,41 28,49" fill="#0284C7" />
            <polygon points="77,45 69,41 69,49" fill="#0284C7" />

            {/* Propagation direction */}
            <text x="415" y="34" fontSize="13" fontWeight="600" fill="#0284C7">
              Phương truyền sóng
            </text>
            <line x1="415" y1="45" x2="575" y2="45" stroke="#0284C7" strokeWidth="2" />
            <polygon points="582,45 572,40 572,50" fill="#0284C7" />

            {/* Spring coils: compressed (x=40..90), stretched Z (90..185), compressed Y (185..245), stretched (245..340), compressed (340..400), uniform unreached X (400..600) */}
            {(() => {
              const centers: number[] = [];
              // Region 1: compressed 40..88 (step 8)
              for (let x = 40; x <= 88; x += 8) centers.push(x);
              // Region 2: stretched Z 88..184 (step 24)
              for (let x = 112; x <= 184; x += 24) centers.push(x);
              // Region 3: compressed Y 184..232 (step 8)
              for (let x = 192; x <= 232; x += 8) centers.push(x);
              // Region 4: stretched 232..328 (step 24)
              for (let x = 256; x <= 328; x += 24) centers.push(x);
              // Region 5: compressed 328..376 (step 8)
              for (let x = 336; x <= 376; x += 8) centers.push(x);
              // Region 6: uniform unreached 376..600 (step 16)
              for (let x = 394; x <= 600; x += 16) centers.push(x);

              return centers.map((cx, idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy="102"
                  rx="11"
                  ry="24"
                  fill="none"
                  stroke={cx >= 385 ? '#64748B' : '#0F172A'}
                  strokeWidth="2"
                />
              ));
            })()}

            {/* Point labels Z, Y, X */}
            <circle cx="148" cy="76" r="4" fill="#0284C7" />
            <text x="148" y="66" fontSize="14" fontWeight="700" textAnchor="middle" fill="#0F172A">
              Z
            </text>
            <circle cx="212" cy="76" r="4" fill="#0284C7" />
            <text x="212" y="66" fontSize="14" fontWeight="700" textAnchor="middle" fill="#0F172A">
              Y
            </text>
            <circle cx="490" cy="76" r="4" fill="#0284C7" />
            <text x="490" y="66" fontSize="14" fontWeight="700" textAnchor="middle" fill="#0F172A">
              X
            </text>

            {/* Annotations below */}
            <text x="148" y="146" fontSize="12" fontWeight="600" textAnchor="middle" fill="#475569">
              Dãn
            </text>
            <text x="212" y="146" fontSize="12" fontWeight="600" textAnchor="middle" fill="#0284C7">
              Nén
            </text>

            {/* Brackets */}
            <path d="M 40 156 L 40 166 L 376 166 L 376 156" fill="none" stroke="#0284C7" strokeWidth="1.5" />
            <text x="208" y="184" fontSize="12" fontWeight="600" textAnchor="middle" fill="#0284C7">
              Vùng sóng đã truyền qua
            </text>

            <path d="M 384 156 L 384 166 L 600 166 L 600 156" fill="none" stroke="#64748B" strokeWidth="1.5" />
            <text x="492" y="184" fontSize="12" fontWeight="500" textAnchor="middle" fill="#475569">
              Sóng chưa truyền đến
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            Hình 9.2 (SGK Vật lí 11 KNTT): Một sóng dọc truyền trên lò xo
          </figcaption>
        </figure>
      );

    case 'spring_zoom_wavelength':
      return (
        <figure className="my-4 rounded-xl border border-sky-200 bg-white p-4">
          <svg
            viewBox="0 0 600 120"
            className="w-full max-w-[560px] mx-auto h-auto"
            role="img"
            aria-label="Một phần sóng dọc truyền trên lò xo với các vùng nén và dãn xen kẽ"
          >
            {(() => {
              const centers: number[] = [];
              for (let x = 30; x <= 570; ) {
                // Create periodic compression & rarefaction with period 135
                const phase = ((x - 30) % 135) / 135;
                const step = 7 + 12 * (0.5 - 0.5 * Math.cos(phase * 2 * Math.PI));
                centers.push(x);
                x += step;
              }
              return centers.map((cx, idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy="54"
                  rx="9"
                  ry="24"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="1.75"
                />
              ));
            })()}
            <text x="97" y="102" fontSize="12" textAnchor="middle" fill="#0284C7" fontWeight="600">
              Vùng dãn
            </text>
            <text x="165" y="102" fontSize="12" textAnchor="middle" fill="#0F172A" fontWeight="600">
              Vùng nén
            </text>
            <text x="300" y="102" fontSize="12" textAnchor="middle" fill="#0F172A" fontWeight="600">
              Vùng nén
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            Một phần của sóng dọc truyền trên sợi dây lò xo (các vùng nén và vùng dãn xen kẽ đều đặn)
          </figcaption>
        </figure>
      );

    case 'oscilloscope_9_4':
      return (
        <figure className="my-4 rounded-xl border border-sky-200 bg-white p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { id: 'a', label: 'Hình 9.4a (Ban đầu)', cycles: 5, amp: 24, note: '5 chu kì / 0,010 s · Biên độ trung bình' },
              { id: 'b', label: 'Hình 9.4b', cycles: 5, amp: 38, note: '5 chu kì / 0,010 s · Biên độ lớn hơn' },
              { id: 'c', label: 'Hình 9.4c', cycles: 2.5, amp: 24, note: '2,5 chu kì / 0,010 s · Biên độ như a' },
              { id: 'd', label: 'Hình 9.4d', cycles: 10, amp: 24, note: '10 chu kì / 0,010 s · Biên độ như a' },
              { id: 'e', label: 'Hình 9.4e', cycles: 5, amp: 12, note: '5 chu kì / 0,010 s · Biên độ nhỏ hơn' },
            ].map((item) => {
              const width = 200;
              const height = 96;
              const midY = 48;
              const pts: string[] = [];
              for (let x = 0; x <= width; x += 2) {
                const t = x / width;
                const y = midY - item.amp * Math.sin(2 * Math.PI * item.cycles * t);
                pts.push(`${x === 0 ? 'M' : 'L'} ${x + 12} ${y.toFixed(1)}`);
              }
              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5"
                >
                  <div className="text-xs font-semibold text-slate-800 mb-1">{item.label}</div>
                  <svg viewBox="0 0 224 114" className="w-full h-auto bg-white rounded border border-slate-200">
                    {/* Grid */}
                    <line x1="12" y1="24" x2="212" y2="24" stroke="#E2E8F0" strokeWidth="1" />
                    <line x1="12" y1="48" x2="212" y2="48" stroke="#CBD5E1" strokeWidth="1" />
                    <line x1="12" y1="72" x2="212" y2="72" stroke="#E2E8F0" strokeWidth="1" />
                    <line x1="112" y1="8" x2="112" y2="90" stroke="#E2E8F0" strokeWidth="1" />
                    <line x1="212" y1="8" x2="212" y2="90" stroke="#E2E8F0" strokeWidth="1" />
                    {/* Wave */}
                    <path d={pts.join(' ')} fill="none" stroke="#0284C7" strokeWidth="2" />
                    {/* Axis ticks */}
                    <text x="12" y="106" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">
                      0,0
                    </text>
                    <text x="112" y="106" fontSize="9" textAnchor="middle" fill="#475569" fontFamily="IBM Plex Mono, monospace">
                      0,005
                    </text>
                    <text x="212" y="106" fontSize="9" textAnchor="end" fill="#475569" fontFamily="IBM Plex Mono, monospace">
                      0,010 t(s)
                    </text>
                  </svg>
                </div>
              );
            })}
          </div>
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            Hình 9.4 (SGK Vật lí 11 KNTT): Đồ thị dao động kí mô tả biên độ và tần số của âm theo thời gian t (s)
          </figcaption>
        </figure>
      );
  }
};
