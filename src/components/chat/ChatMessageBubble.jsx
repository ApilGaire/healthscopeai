import { Bot, UserRound } from 'lucide-react';
import { formatDateTime } from '../../utils/healthMetrics';

export default function ChatMessageBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser ? (
        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <Bot className="h-5 w-5" />
        </div>
      ) : null}

      <div
        className={`max-w-3xl rounded-[28px] px-5 py-4 shadow-sm ${
          isUser ? 'bg-gradient-to-r from-brand-600 to-sky-600 text-white' : 'border border-slate-200 bg-white text-slate-700'
        }`}
      >
        <p className={`mb-2 text-xs font-semibold ${isUser ? 'text-white/70' : 'text-slate-400'}`}>
          {isUser ? 'You' : 'HealthScope AI'} • {formatDateTime(message.timestamp)}
        </p>
        <p className="whitespace-pre-line text-sm leading-7">{message.content}</p>
      </div>

      {isUser ? (
        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
          <UserRound className="h-5 w-5" />
        </div>
      ) : null}
    </div>
  );
}
