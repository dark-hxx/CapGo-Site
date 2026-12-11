import React, { useState } from 'react';
import { Terminal, Copy, Check } from 'lucide-react';
import { DICT, type Lang } from '../../i18n/dict';

interface Props {
  lang: Lang;
}

export default function AgentCliLab({ lang }: Props) {
  const t = DICT[lang].agent;
  const [cmdIdx, setCmdIdx] = useState(0);
  const [copiedSkill, setCopiedSkill] = useState(false);
  const [sw1, setSw1] = useState(true);
  const [sw2, setSw2] = useState(true);

  const activeCmd = t.cmds[cmdIdx] || t.cmds[0];

  const copySkill = () => {
    const str = 'npx skills add dark-hxx/CapGo -g';
    if (navigator.clipboard) navigator.clipboard.writeText(str).catch(() => {});
    setCopiedSkill(true);
    window.setTimeout(() => setCopiedSkill(false), 1600);
  };

  return (
    <section id="ai-agent" className="py-16 sm:py-22 bg-[#0B0F17] border-y border-slate-800/90 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Narrative + Interactive Command Switcher + Copy */}
          <div className="lg:col-span-6 min-w-0">
            <div className="inline-flex items-center gap-2 font-mono-code text-xs font-semibold text-blue-400">
              <Terminal className="w-3.5 h-3.5" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="mt-4 text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              {t.title}
            </h2>

              <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-300">
                {t.desc}
              </p>

              {/* Command Selector Tabs */}
              <div className="mt-6 flex flex-wrap gap-2">
                {t.cmds.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCmdIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg font-mono-code text-xs font-semibold border transition-colors cursor-pointer ${
                      idx === cmdIdx
                        ? 'bg-blue-600 text-white border-blue-500'
                        : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-slate-500'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Copy npx skills command */}
              <div className="mt-4 rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <code className="font-mono-code text-xs sm:text-[13px] text-sky-300 overflow-x-auto whitespace-nowrap">
                  $ npx skills add dark-hxx/CapGo -g
                </code>
                <button
                  type="button"
                  onClick={copySkill}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white shrink-0 cursor-pointer"
                >
                  {copiedSkill ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSkill ? t.copiedSkill : t.copySkill}</span>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {['Claude Code', 'Cursor', 'Antigravity', 'Codex', 'Grok'].map((name) => (
                  <span
                    key={name}
                    className="font-mono-code text-[11.5px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Clean Stacked Terminal + Native Preferences Switches */}
            <div className="lg:col-span-6 min-w-0 flex flex-col gap-4">
              {/* Terminal Card */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl">
                <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between font-mono-code text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span>Windows Terminal · CapGo.com</span>
                  <span className="text-sky-400">--json</span>
                </div>
                <div className="p-4 font-mono-code text-xs leading-relaxed overflow-x-auto">
                  <div className="text-sky-400 font-semibold">{activeCmd.cmd}</div>
                  <pre className="mt-2 text-emerald-300 whitespace-pre">{activeCmd.json}</pre>
                </div>
              </div>

              {/* Native Preferences AI Agent Card */}
              <div className="rounded-2xl bg-white text-slate-900 border border-slate-200 p-4 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <img src="/logo.svg" alt="" className="w-4 h-4 rounded-xs" />
                    <span>CapGo · AI Agent</span>
                  </div>
                  <span className="font-mono-code text-[10.5px] px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-semibold">
                    SKILL.md
                  </span>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="py-2 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-900">{t.switch1Title}</div>
                      <div className="text-[11px] text-slate-500">{t.switch1Sub}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSw1(!sw1)}
                      aria-label={t.switch1Title}
                      className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer shrink-0 ${
                        sw1 ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow" />
                    </button>
                  </div>

                  <div className="pt-2.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-slate-900">{t.switch2Title}</div>
                      <div className="text-[11px] text-slate-500">{t.switch2Sub}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSw2(!sw2)}
                      aria-label={t.switch2Title}
                      className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center cursor-pointer shrink-0 ${
                        sw2 ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
