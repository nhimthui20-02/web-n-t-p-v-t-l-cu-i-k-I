import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

type WaveMode = 'transverse' | 'longitudinal';

export const WaveSimulator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<WaveMode>('transverse');
  const [frequency, setFrequency] = useState<number>(2);
  const [speed, setSpeed] = useState<number>(6);
  const [playing, setPlaying] = useState<boolean>(true);

  const wavelength = (speed / frequency).toFixed(2);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;
    let lastTimestamp = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;
      if (playing) {
        time += dt;
      }

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Subtle coordinate grid
      ctx.strokeStyle = '#E6F0FA';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < width; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 16);
        ctx.lineTo(gx, height - 16);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(16, height / 2);
      ctx.lineTo(width - 16, height / 2);
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      const count = 28;
      const startX = 28;
      const endX = width - 28;
      const span = endX - startX;
      const omega = 2 * Math.PI * (frequency * 0.55);
      const lambdaPx = Math.max(85, Math.min(260, (speed / frequency) * 42));
      const k = (2 * Math.PI) / lambdaPx;

      if (mode === 'transverse') {
        const amp = 38;
        // Continuous wave curve
        ctx.beginPath();
        for (let px = startX; px <= endX; px += 3) {
          const y = height / 2 - amp * Math.sin(omega * time - k * (px - startX));
          if (px === startX) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
        ctx.strokeStyle = '#7DD3FC';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Particles oscillating vertically
        for (let i = 0; i < count; i++) {
          const x = startX + (i / (count - 1)) * span;
          const y = height / 2 - amp * Math.sin(omega * time - k * (x - startX));
          const isHighlighted = i === 10;

          if (isHighlighted) {
            // Vertical oscillation guide
            ctx.beginPath();
            ctx.moveTo(x, height / 2 - amp - 8);
            ctx.lineTo(x, height / 2 + amp + 8);
            ctx.strokeStyle = '#0284C7';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(x, y, isHighlighted ? 6.5 : 4.2, 0, Math.PI * 2);
          ctx.fillStyle = isHighlighted ? '#0284C7' : '#0F172A';
          ctx.fill();
        }
      } else {
        // Longitudinal wave: particles oscillate horizontally
        const amp = 14;
        const rows = [height / 2 - 22, height / 2, height / 2 + 22];

        for (let i = 0; i < count; i++) {
          const x0 = startX + (i / (count - 1)) * span;
          const dx = amp * Math.sin(omega * time - k * (x0 - startX));
          const x = x0 + dx;
          const isHighlighted = i === 10;

          if (isHighlighted) {
            ctx.beginPath();
            ctx.moveTo(x0 - amp - 6, height / 2);
            ctx.lineTo(x0 + amp + 6, height / 2);
            ctx.strokeStyle = '#0284C7';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          for (let r = 0; r < rows.length; r++) {
            const cy = rows[r];
            ctx.beginPath();
            ctx.arc(x, cy, isHighlighted && r === 1 ? 6 : 3.6, 0, Math.PI * 2);
            ctx.fillStyle = isHighlighted && r === 1 ? '#0284C7' : r === 1 ? '#0F172A' : '#64748B';
            ctx.fill();
          }
        }
      }

      // Propagation direction label
      ctx.fillStyle = '#0369A1';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Phương truyền sóng →', width - 142, 22);

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [mode, frequency, speed, playing]);

  return (
    <div className="bg-white rounded-2xl border border-sky-200/90 p-5 shadow-sm flex flex-col justify-between h-full">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              Mô phỏng Sóng ngang & Sóng dọc
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Quan sát phần tử màu xanh dương chỉ dao động tại chỗ quanh vị trí cân bằng
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-sky-50 rounded-lg border border-sky-100">
            <button
              type="button"
              onClick={() => setMode('transverse')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'transverse'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sóng ngang
            </button>
            <button
              type="button"
              onClick={() => setMode('longitudinal')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                mode === 'longitudinal'
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sóng dọc
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-sky-100 bg-[#F8FBFF] overflow-hidden">
          <canvas ref={canvasRef} className="w-full h-44 block" />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-sky-100 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
              <span>Tần số f</span>
              <span className="font-mono tabular-nums text-sky-700 font-semibold">{frequency} Hz</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              step={0.5}
              value={frequency}
              onChange={(e) => setFrequency(parseFloat(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </label>
          <label className="block">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
              <span>Tốc độ truyền sóng v</span>
              <span className="font-mono tabular-nums text-sky-700 font-semibold">{speed} m/s</span>
            </div>
            <input
              type="range"
              min={2}
              max={10}
              step={1}
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="text-slate-600">
            Bước sóng:{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-900">
              λ = v / f = {wavelength} m
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-200 bg-white hover:bg-sky-50 text-slate-700 font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Tạm dừng' : 'Tiếp tục'}
            </button>
            <button
              type="button"
              onClick={() => {
                setFrequency(2);
                setSpeed(6);
                setPlaying(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-200 bg-white hover:bg-sky-50 text-slate-700 font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Đặt lại
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
