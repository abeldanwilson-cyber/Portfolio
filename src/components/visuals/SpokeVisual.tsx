import { useState } from 'react';
import { KeyRound, Lock, Server, ShieldCheck } from 'lucide-react';

const ARCHITECTURE_VIEWS = [
  {
    id: 'e2ee',
    label: 'Post-Quantum E2EE',
    eyebrow: 'Client-Side Cryptography',
    items: [
      {
        icon: ShieldCheck,
        title: 'Hybrid Post-Quantum Encryption',
        detail:
          'Hybrid Post-Quantum E2EE (ML-KEM-768 + X25519 + AES-256-GCM with AAD) and automatic group key rotation.',
      },
      {
        icon: KeyRound,
        title: 'On-Device Keystore & PIN Lock',
        detail:
          'Local IndexedDB keystore + PBKDF2-SHA256 PIN lock (310,000 rounds), keeping private keys strictly on the user’s device.',
      },
    ],
    chips: ['ML-KEM-768 + X25519', 'AES-256-GCM (AAD)', 'Safety Numbers'],
  },
  {
    id: 'zero-knowledge',
    label: 'Zero-Knowledge Backend',
    eyebrow: 'Server & Storage Hardening',
    items: [
      {
        icon: Server,
        title: 'Zero-Knowledge Serverless API',
        detail:
          'Zero-Knowledge TypeScript serverless API with token verification, rate limiting, strict CSP/HSTS and automated expired-message purge.',
      },
      {
        icon: Lock,
        title: 'Default-Deny Firestore Rules',
        detail:
          'Hardened default-deny Firestore security rules — zero plaintext stored on the server.',
      },
    ],
    chips: ['Zero Plaintext', 'Strict CSP / HSTS', 'Disappearing Messages'],
  },
] as const;

export default function SpokeVisual() {
  const [selectedViewId, setSelectedViewId] = useState<'e2ee' | 'zero-knowledge'>('e2ee');
  const activeView =
    ARCHITECTURE_VIEWS.find((v) => v.id === selectedViewId) ?? ARCHITECTURE_VIEWS[0];

  return (
    <div
      aria-label="Spoke security architecture highlights"
      className="h-full rounded-2xl bg-[#F7F5F0] border border-[#121316]/10 overflow-hidden flex flex-col"
    >
      {/* Top Product Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-white border-b border-[#121316]/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
            <Lock className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-tight text-[#121316] leading-none">
              Spoke Architecture
            </p>
            <p className="font-mono text-[10px] text-[#52555E] mt-0.5">
              Key Technical Highlights
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EFECE5] border border-[#121316]/10 font-mono text-[10px] text-[#121316]">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
          Zero-Knowledge
        </span>
      </div>

      {/* Interactive Split Highlights Surface */}
      <div className="grid grid-cols-1 sm:grid-cols-12 flex-1 min-h-[260px]">
        {/* Left Highlight Switcher */}
        <div
          role="tablist"
          aria-label="Spoke architecture layers"
          className="sm:col-span-5 bg-[#EFECE5]/75 border-b sm:border-b-0 sm:border-r border-[#121316]/[0.08] p-3.5 space-y-2"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52555E] px-2 pt-1">
            Security Layers
          </p>
          {ARCHITECTURE_VIEWS.map((view) => {
            const isSelected = view.id === selectedViewId;
            return (
              <button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedViewId(view.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-white border-indigo-600/30 shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-white/60'
                }`}
              >
                <span className="block text-xs font-semibold text-[#121316]">
                  {view.label}
                </span>
                <span className="block font-mono text-[10px] text-[#52555E] mt-0.5">
                  {view.eyebrow}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Highlights Detail Panel */}
        <div className="sm:col-span-7 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#121316]/[0.08]">
              <span className="text-xs font-bold text-[#121316]">
                {activeView.label}
              </span>
              <span className="font-mono text-[10px] text-indigo-600">
                {activeView.eyebrow}
              </span>
            </div>

            {activeView.items.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl bg-[#F7F5F0] border border-[#121316]/[0.07] p-3.5 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                    <span className="text-xs font-semibold text-[#121316]">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#52555E] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Subtle Spec Chips */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#121316]/[0.07]">
            {activeView.chips.map((chip) => (
              <span
                key={chip}
                className="px-2.5 py-1 rounded-lg bg-[#EFECE5] font-mono text-[10px] text-[#121316]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
