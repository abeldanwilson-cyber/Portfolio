import { useState } from 'react';
import { Globe, MessageSquare, Send, Smartphone, Users } from 'lucide-react';

const THREADS = [
  {
    id: 'group',
    name: 'Group Messaging',
    type: 'Group Thread',
    messages: [
      {
        sender: 'Android App',
        outgoing: false,
        text: 'Connected on the Android build — group updates arrive in real time.',
      },
      {
        sender: 'Web App',
        outgoing: true,
        text: 'Received on web right away. Real-time sync stays consistent across both platforms.',
      },
    ],
  },
  {
    id: 'direct',
    name: 'Direct Chat',
    type: 'Individual Thread',
    messages: [
      {
        sender: 'Contact',
        outgoing: false,
        text: 'Checking in on the latest project milestone.',
      },
      {
        sender: 'You',
        outgoing: true,
        text: 'Just shared the update — both web and Android clients stay synced through Firebase.',
      },
    ],
  },
] as const;

export default function AuraVisual() {
  const [selectedThreadId, setSelectedThreadId] = useState<'group' | 'direct'>('group');
  const activeThread =
    THREADS.find((t) => t.id === selectedThreadId) ?? THREADS[0];

  return (
    <div
      aria-label="AURA illustrative communication interface preview"
      className="rounded-3xl bg-[#F7F5F0] border border-[#121316]/12 overflow-hidden shadow-[0_20px_50px_-28px_rgba(18,19,22,0.22)]"
    >
      {/* Top Studio Product Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 bg-white border-b border-[#121316]/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
            <MessageSquare className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-tight text-[#121316] leading-none">
              AURA
            </p>
            <p className="font-mono text-[10px] text-[#52555E] mt-0.5">
              Illustrative Product Preview
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFECE5] border border-[#121316]/10 font-mono text-[10px] text-[#121316]">
            <Globe className="w-3 h-3 text-indigo-600" />
            Web
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFECE5] border border-[#121316]/10 font-mono text-[10px] text-[#121316]">
            <Smartphone className="w-3 h-3 text-indigo-600" />
            Android
          </span>
        </div>
      </div>

      {/* Interactive Split Conversation Surface */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[270px]">
        {/* Left Thread Switcher */}
        <div className="sm:col-span-5 bg-[#EFECE5]/75 border-b sm:border-b-0 sm:border-r border-[#121316]/[0.08] p-3.5 space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52555E] px-2 pt-1">
            Channels
          </p>
          {THREADS.map((thread) => {
            const isSelected = thread.id === selectedThreadId;
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => setSelectedThreadId(thread.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl border transition-all ${
                  isSelected
                    ? 'bg-white border-indigo-600/30 shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-white/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#121316]">
                    {thread.name}
                  </span>
                  {thread.id === 'group' && (
                    <Users className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                  )}
                </div>
                <span className="block font-mono text-[10px] text-[#52555E] mt-0.5">
                  {thread.type}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Conversation Canvas */}
        <div className="sm:col-span-7 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#121316]/[0.08]">
              <span className="text-xs font-bold text-[#121316]">
                {activeThread.name}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-indigo-600">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                Firebase Sync
              </span>
            </div>

            {activeThread.messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.outgoing
                    ? 'ml-auto rounded-tr-sm bg-[#121316] text-[#F7F5F0]'
                    : 'rounded-tl-sm bg-[#EFECE5] text-[#121316]'
                }`}
              >
                <p
                  className={`font-mono text-[9px] uppercase tracking-wider mb-1 ${
                    msg.outgoing ? 'text-indigo-300' : 'text-[#52555E]'
                  }`}
                >
                  {msg.sender}
                </p>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          {/* Composer Bar */}
          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F7F5F0] border border-[#121316]/10">
            <span className="text-[11px] text-[#52555E] truncate">
              Message {activeThread.name}...
            </span>
            <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Send className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
