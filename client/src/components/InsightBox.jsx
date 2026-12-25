import { useMemo } from 'react';
import { Lightbulb } from 'lucide-react';
import { generateInsights } from '../utils/aiInsights';

export default function InsightBox({ habits }) {
  const tips = useMemo(() => generateInsights(habits), [habits]);
  return (
    <div className="stack">
      {tips.map((t) => (
        <div key={t} className="card callout">
          <Lightbulb size={20} />
          <div><strong>AI Insight</strong><p>{t}</p></div>
        </div>
      ))}
    </div>
  );
}
