import { lastNDays, today, weekdayIndex, weekdayName, toISO } from './dateHelpers';

// Streak of consecutive days ending today (or yesterday if today isn't done yet)
export function currentStreak(completions) {
  const set = new Set(completions);
  const d = new Date();
  if (!set.has(toISO(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(toISO(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// Rule-based pattern analysis over the last 28 days
export function generateInsights(habits) {
  if (!habits.length) return ['Add your first habit to start getting personalised insights.'];

  const days = lastNDays(28);
  const tips = [];
  const byWeekday = Array(7).fill(0).map(() => ({ done: 0, possible: 0 }));
  let totalDone = 0;

  habits.forEach((h) => {
    const set = new Set(h.completions);
    days.forEach((d) => {
      const wd = weekdayIndex(d);
      byWeekday[wd].possible++;
      if (set.has(d)) { byWeekday[wd].done++; totalDone++; }
    });
  });

  if (totalDone === 0) {
    return ['No check-ins yet. Start small: complete one habit today to begin a streak.'];
  }

  // Best / worst weekday
  const rates = byWeekday.map((x, i) => ({ i, rate: x.possible ? x.done / x.possible : 0 }));
  const best = [...rates].sort((a, b) => b.rate - a.rate)[0];
  const worst = [...rates].sort((a, b) => a.rate - b.rate)[0];
  tips.push(`You are most consistent on ${weekdayName(best.i)}s (${Math.round(best.rate * 100)}% completed).`);
  if (worst.rate < best.rate) {
    tips.push(`${weekdayName(worst.i)}s are your weakest day (${Math.round(worst.rate * 100)}%). Try scheduling an easier version of your habits then.`);
  }

  // Weekday vs weekend
  const avg = (idx) => {
    const s = idx.reduce((a, i) => a + byWeekday[i].done, 0);
    const p = idx.reduce((a, i) => a + byWeekday[i].possible, 0);
    return p ? s / p : 0;
  };
  const wk = avg([1, 2, 3, 4, 5]), we = avg([0, 6]);
  if (wk - we > 0.15) tips.push('You are most consistent on weekdays. Plan a simple weekend routine to keep momentum.');
  else if (we - wk > 0.15) tips.push('Weekends work better for you than weekdays. Try attaching habits to your morning commute or lunch break.');

  // Weakest habit and best streak
  const stats = habits.map((h) => {
    const done = days.filter((d) => h.completions.includes(d)).length;
    return { title: h.title, rate: done / 28, streak: currentStreak(h.completions) };
  });
  const weakest = [...stats].sort((a, b) => a.rate - b.rate)[0];
  if (stats.length > 1 && weakest.rate < 0.5) {
    tips.push(`"${weakest.title}" is slipping (${Math.round(weakest.rate * 100)}% in 28 days). Try setting an evening reminder for it.`);
  }
  const top = [...stats].sort((a, b) => b.streak - a.streak)[0];
  if (top.streak >= 3) tips.push(`Great work: "${top.title}" is on a ${top.streak}-day streak. Keep it going!`);

  // Today's progress nudge
  const doneToday = habits.filter((h) => h.completions.includes(today())).length;
  if (doneToday < habits.length) {
    tips.push(`${habits.length - doneToday} habit${habits.length - doneToday > 1 ? 's' : ''} left today. Try setting reminders in the evening for better completion rates.`);
  } else {
    tips.push('You completed every habit today. Nice work!');
  }
  return tips;
}

export function bestStreak(completions) {
  const s = [...new Set(completions)].sort();
  let best = 0, run = 0, prev = null;
  for (const d of s) {
    const [y, m, dd] = d.split('-').map(Number);
    const t = Date.UTC(y, m - 1, dd);
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1;
    best = Math.max(best, run); prev = t;
  }
  return best;
}

export function achievements(habits) {
  const best = Math.max(0, ...habits.map((h) => bestStreak(h.completions)));
  return [
    { title: 'First check-in', earned: habits.some((h) => h.completions.length > 0) },
    { title: '3-day streak', earned: best >= 3 },
    { title: '7-day streak', earned: best >= 7 },
    { title: '30-day streak', earned: best >= 30 },
    { title: '5 habits tracked', earned: habits.length >= 5 },
  ];
}

export function analysisMessage(rate) {
  if (rate < 30) return `Building new habits takes time. Your ${rate}% rate is a starting point. Try focusing on 1-2 key habits first.`;
  if (rate < 70) return `Good progress! Your ${rate}% completion rate shows growing consistency. Try pairing habits with a fixed time of day.`;
  return `Excellent work! Your ${rate}% completion rate is outstanding. Keep your streaks alive and consider adding a new challenge.`;
}
