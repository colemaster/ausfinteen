import { useEffect, useState } from 'react';
import { useSearchParams } from '@/lib/router';
import { Card } from '@/components/ui/Card';
import type { TopicGuide } from '@/data/mandy-topics';
import { WebReferenceLink } from '@/components/shared/WebReferenceLink';
import { ActionStepBadge } from '@/components/shared/ActionStepBadge';
import { ChevronDown, ChevronUp, Sparkles, HelpCircle } from 'lucide-react';
import { soundLazy as sound } from '@/lib/sound-lazy';

interface TopicGuideAccordionProps {
  topics: TopicGuide[];
  title?: string;
  /**
   * Show an "Expand all / Collapse all" toggle button in the header.
   * Enables multi-open mode (several topics expanded at once).
   */
  collapsibleAll?: boolean;
}

export function TopicGuideAccordion({
  topics,
  title = 'Topic Q&A Guide',
  collapsibleAll = true,
}: TopicGuideAccordionProps) {
  const [searchParams] = useSearchParams();
  const deepLinkTopic = searchParams.get('topic');
  const [openIds, setOpenIds] = useState<Set<string>>(() => {
    if (deepLinkTopic && topics.some(t => t.id === deepLinkTopic)) return new Set([deepLinkTopic]);
    const first = topics[0]?.id;
    return first ? new Set([first]) : new Set();
  });

  // When a deep link (?topic=<id>) arrives after mount, open + scroll to it
  useEffect(() => {
    if (deepLinkTopic && topics.some(t => t.id === deepLinkTopic)) {
      setOpenIds(new Set([deepLinkTopic]));
      const t = setTimeout(() => {
        document.getElementById(`topic-${deepLinkTopic}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
      return () => clearTimeout(t);
    }
  }, [deepLinkTopic, topics]);

  const toggleTopic = (id: string) => {
    sound.playClick();
    setOpenIds(prev => {
      if (collapsibleAll) {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      }
      if (prev.has(id) && prev.size === 1) return new Set();
      return new Set([id]);
    });
  };

  const allOpen = topics.length > 0 && openIds.size === topics.length;
  const handleToggleAll = () => {
    sound.playClick();
    setOpenIds(allOpen ? new Set() : new Set(topics.map(t => t.id)));
  };

  return (
    <Card variant="glass" className="p-6 space-y-5">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h2 className="text-xl font-bold text-foreground">{title}</h2>
          <span className="text-xs text-muted-foreground font-mono">({topics.length} topics)</span>
        </div>

        {topics.length > 0 && (
          <button
            type="button"
            onClick={handleToggleAll}
            aria-expanded={allOpen}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-muted-foreground hover:text-foreground transition-all shadow-xs"
          >
            {allOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{allOpen ? 'Collapse All' : 'Expand All'}</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        {topics.map(t => {
          const isOpen = openIds.has(t.id);
          return (
            <div
              key={t.id}
              id={`topic-${t.id}`}
              className={`rounded-2xl border transition-all shadow-xs overflow-hidden ${
                isOpen
                  ? 'border-primary/40 bg-card shadow-sm'
                  : 'border-border bg-card/80 hover:border-primary/30 hover:bg-card'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleTopic(t.id)}
                aria-expanded={isOpen}
                aria-controls={`topic-panel-${t.id}`}
                className="w-full p-4 text-left flex items-center justify-between gap-3 focus:outline-none cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className={`w-4 h-4 shrink-0 transition-colors ${isOpen ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className="font-bold text-sm text-foreground">{t.question}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-primary' : 'text-muted-foreground'
                  }`}
                />
              </button>

              {isOpen && (
                <div
                  id={`topic-panel-${t.id}`}
                  className="p-5 border-t border-border/50 bg-muted/20 text-xs text-muted-foreground space-y-3.5 leading-relaxed animate-fade-in"
                >
                  <p className="text-foreground font-medium text-sm sm:text-base leading-snug">
                    {t.answer}
                  </p>

                  {t.actionStep && <ActionStepBadge actionStep={t.actionStep} />}

                  {t.webLink && (
                    <div className="pt-2">
                      <WebReferenceLink link={t.webLink} />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
