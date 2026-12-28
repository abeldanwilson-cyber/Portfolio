import { Globe, Smartphone, Users, MessageSquare, Send } from 'lucide-react';

const CHANNELS = [
  { name: 'Direct Chat', kind: 'Individual', active: false },
  { name: 'Group Space', kind: 'Group Messaging', active: true },
  { name: 'Build Team', kind: 'Group Messaging', active: false },
];

export default function AuraVisual() {
  return (
    <div
      aria-label="AURA messaging application preview"
      className="relative rounded-2xl bg-[#0b0b0d]/95 border border-white/10 overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
    >
      {/* Controlled Ambient Accent */}
      <div className="absolute -top-20 -left-16 w-56 h-56 bg-amber-500/10 rounded-full blur-[70px] pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-white">
            AURA
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-neutral-400 ml-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            Real-time sync
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-neutral-300">
            <Globe className="w-2.5 h-2.5 text-amber-400" />
            Web
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-neutral-300">
            <Smartphone className="w-2.5 h-2.5 text-amber-400" />
            Android
          </span>
        </div>
      </div>

      {/* Messaging Surface */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 min-h-[260px]">
        {/* Conversation Rail */}
        <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-white/[0.06] p-3 space-y-1.5 bg-white/[0.01]">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 px-2 py-1">
            Conversations
          </p>
          {CHANNELS.map((ch) => (
            <div
              key={ch.name}
              className={`px-3 py-2.5 rounded-xl border transition-colors ${
                ch.active
                  ? 'bg-amber-500/10 border-amber-500/25'
                  : 'bg-transparent border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-medium truncate ${
                    ch.active ? 'text-white' : 'text-neutral-300'
                  }`}
                >
                  {ch.name}
                </span>
                {ch.kind === 'Group Messaging' && (
                  <Users className="w-3 h-3 text-neutral-500 shrink-0" />
                )}
              </div>
              <p className="text-[10px] text-neutral-500 mt-0.5">{ch.kind}</p>
            </div>
          ))}
        </div>

        {/* Active Conversation Thread */}
        <div className="sm:col-span-7 p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
              <span className="text-xs font-semibold text-white">Group Space</span>
              <span className="font-mono text-[10px] text-neutral-400">
                Firebase Sync
              </span>
            </div>

            {/* Incoming Bubble */}
            <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white/[0.05] border border-white/[0.08] px-3.5 py-2.5">
              <p className="text-[10px] font-mono text-amber-400/90 mb-1">Member</p>
              <p className="text-xs text-neutral-200 leading-relaxed">
                Joined the thread from Android — messages are syncing immediately.
              </p>
            </div>

            {/* Outgoing Bubble */}
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-amber-500/15 border border-amber-500/25 px-3.5 py-2.5">
              <p className="text-xs text-neutral-100 leading-relaxed">
                Same here on the web app. Both direct chats and group rooms stay in sync.
              </p>
            </div>
          </div>

          {/* Composer Preview */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-neutral-950/90 border border-white/[0.08]">
            <span className="text-[11px] text-neutral-500 truncate">
              Message Group Space...
            </span>
            <span className="w-6 h-6 rounded-lg bg-amber-500/90 text-neutral-950 flex items-center justify-center shrink-0">
              <Send className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
