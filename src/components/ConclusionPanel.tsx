"use client";

import { useState } from "react";
import {
  getTechnicalDecisionLabel,
  getSeverityLabel,
} from "@/lib/constants";

interface ConclusionPanelProps {
  conclusion: {
    technicalDecision: string;
    severity?: string | null;
    correctDecision: boolean;
    explanation: string;
  } | null;
}

export default function ConclusionPanel({ conclusion }: ConclusionPanelProps) {
  const [visible, setVisible] = useState(false);

  if (!conclusion) {
    return (
      <div className="mt-4 p-4 bg-[#1c2333] rounded-lg border border-gray-700">
        <p className="text-gray-400 text-sm">Ingen konklusjon lagt til ennå.</p>
      </div>
    );
  }

  const decisionColors: Record<string, string> = {
    play_on: "bg-blue-600",
    indirect_fk: "bg-sky-400",
    direct_fk: "bg-sky-300",
    penalty: "bg-blue-500",
  };

  const severityColors: Record<string, string> = {
    no_offence: "bg-cyan-400 text-gray-900",
    careless: "bg-green-400 text-gray-900",
    reckless: "bg-yellow-400 text-gray-900",
    borderline: "bg-orange-400 text-gray-900",
    sfp_vc: "bg-red-500 text-white",
  };

  return (
    <div className="mt-4">
      <button
        onClick={() => setVisible(!visible)}
        className="w-full py-3 px-6 bg-[#1c2333] hover:bg-[#242d3d] border border-gray-700 rounded-lg text-white font-medium transition-colors flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
        {visible ? "Skjul konklusjon" : "Vis konklusjon"}
      </button>

      {visible && (
        <div className="mt-4 space-y-4 animate-in slide-in-from-top-2">
          {/* Technical Decision */}
          <div>
            <h3 className="text-white font-bold text-lg mb-3">TEKNISK AVGJØRELSE</h3>
            <div className="flex gap-2 flex-wrap">
              {["play_on", "indirect_fk", "direct_fk", "penalty"].map((d) => (
                <span
                  key={d}
                  className={`px-4 py-2 rounded text-sm font-medium ${
                    conclusion.technicalDecision === d
                      ? `${decisionColors[d]} text-white ring-2 ring-white`
                      : "bg-[#1c2333] text-gray-500"
                  }`}
                >
                  {getTechnicalDecisionLabel(d)}
                </span>
              ))}
            </div>
          </div>

          {/* Severity */}
          {conclusion.severity && (
            <div>
              <h3 className="text-white font-bold text-lg mb-3">ALVORLIGHETSGRAD</h3>
              <div className="flex gap-2 flex-wrap">
                {["no_offence", "careless", "reckless", "borderline", "sfp_vc"].map(
                  (s) => (
                    <span
                      key={s}
                      className={`px-4 py-2 rounded text-sm font-medium ${
                        conclusion.severity === s
                          ? `${severityColors[s]} ring-2 ring-white`
                          : "bg-[#1c2333] text-gray-500"
                      }`}
                    >
                      {getSeverityLabel(s)}
                    </span>
                  )
                )}
              </div>
            </div>
          )}

          {/* Correct decision indicator */}
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded text-sm font-medium ${
                conclusion.correctDecision
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {conclusion.correctDecision ? "Korrekt avgjørelse" : "Feil avgjørelse"}
            </span>
          </div>

          {/* Explanation */}
          {conclusion.explanation && (
            <div className="bg-[#1c2333] rounded-lg p-4 border border-gray-700">
              <h4 className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                Forklaring
              </h4>
              <p className="text-white text-sm leading-relaxed">
                {conclusion.explanation}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
