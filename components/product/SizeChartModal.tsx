"use client";

import { X } from "lucide-react";

interface SizeChartModalProps {
  open: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: "XS", chest: "34–36", length: "26.0", shoulder: "16.5" },
  { size: "S", chest: "36–38", length: "27.0", shoulder: "17.5" },
  { size: "M", chest: "39–41", length: "28.0", shoulder: "18.5" },
  { size: "L", chest: "42–44", length: "29.0", shoulder: "19.5" },
  { size: "XL", chest: "45–47", length: "30.0", shoulder: "20.5" },
];

export function SizeChartModal({ open, onClose }: SizeChartModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/45" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg p-7 shadow-2xl animate-modal-in">
        <div className="flex items-center justify-between border-b border-[#e4e2dd] pb-4">
          <h3 className="font-display text-2xl tracking-wide text-[#333738]">
            SIZE GUIDE
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size chart"
            className="p-1 text-[#333738] hover:opacity-65 cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <p className="text-xs text-[#6b6864] mt-4">
          All garment measurements are listed in inches. Our silhouettes are tailored for an effortless relaxed drape — take your true size, or size up for an oversized fit.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#333738]/20 text-[10px] uppercase tracking-[0.16em] text-[#908c85]">
                <th className="py-2.5">Size</th>
                <th className="py-2.5">Chest</th>
                <th className="py-2.5">Body Length</th>
                <th className="py-2.5">Shoulder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e2dd] text-[#333738]">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size}>
                  <td className="py-2.5 font-medium">{row.size}</td>
                  <td className="py-2.5">{row.chest}&Prime;</td>
                  <td className="py-2.5">{row.length}&Prime;</td>
                  <td className="py-2.5">{row.shoulder}&Prime;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
