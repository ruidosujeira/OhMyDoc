import { CheckCircle2, Eye, Flame, MessageCircle, ThumbsUp } from "lucide-react";
import type { Topic } from "@/lib/data";
import { compactNumber } from "@/lib/format";
import { Avatar } from "./avatar";

export function TopicRow({ topic }: { topic: Topic }) {
  return (
    <a
      href="#"
      className="group flex gap-3 px-4 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
    >
      <Avatar name={topic.author} gradient={topic.avatarColor} size="lg" />

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-block h-2 w-2 shrink-0 rounded-full ${topic.categoryColor}`}
            aria-hidden
          />
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {topic.category}
          </span>
          {topic.solved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <CheckCircle2 className="h-3 w-3" /> Resolvido
            </span>
          )}
          {topic.hot && (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-semibold text-orange-600 dark:bg-orange-500/10 dark:text-orange-400">
              <Flame className="h-3 w-3" /> Em alta
            </span>
          )}
        </div>

        <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-slate-800 transition-colors group-hover:text-brand-600 dark:text-slate-100 dark:group-hover:text-brand-300">
          {topic.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
          <span className="font-medium text-slate-500 dark:text-slate-400">
            @{topic.author}
          </span>
          <span className="inline-flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" /> {compactNumber(topic.replies)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {compactNumber(topic.views)}
          </span>
          <span className="inline-flex items-center gap-1">
            <ThumbsUp className="h-3.5 w-3.5" /> {compactNumber(topic.likes)}
          </span>
          <span className="ml-auto hidden text-slate-400 sm:inline">
            {topic.lastActivity}
          </span>
        </div>
      </div>
    </a>
  );
}
