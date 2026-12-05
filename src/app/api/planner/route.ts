import { NextResponse } from 'next/server';
import { tours, destinations } from '@/lib/data';

const areaTours: Record<string, typeof tours> = {
  'Siem Reap': tours.filter((t) => t.area === 'Siem Reap'),
  'Phnom Penh': tours.filter((t) => t.area === 'Phnom Penh'),
  'Sihanoukville': tours.filter((t) => t.area === 'Sihanoukville & Islands'),
};

function matchToursByInterest(interest: string, list: typeof tours) {
  const key = interest.toLowerCase();
  return list.filter((t) => {
    const blob = (t.title + ' ' + t.summary + ' ' + t.highlights.join(' ') + ' ' + t.category).toLowerCase();
    if (key === 'temples') return blob.includes('temple') || blob.includes('angkor') || blob.includes('bayon') || blob.includes('ta prohm');
    if (key === 'nature') return blob.includes('lake') || blob.includes('floating') || blob.includes('nature') || blob.includes('island') || blob.includes('beach');
    if (key === 'food') return blob.includes('cook') || blob.includes('food') || blob.includes('market') || blob.includes('lunch');
    if (key === 'beaches') return blob.includes('island') || blob.includes('beach') || blob.includes('koh rong');
    if (key === 'culture') return blob.includes('culture') || blob.includes('museum') || blob.includes('palace') || blob.includes('royal');
    if (key === 'adventure') return blob.includes('snorkel') || blob.includes('tuk-tuk') || blob.includes('adventure');
    if (key === 'relaxing') return blob.includes('sunset') || blob.includes('beach') || blob.includes('bungalow');
    return false;
  });
}

function buildPlan(days: number, travelers: number, interests: string[], start: string, budget: string, notes: string): string {
  const areaList = areaTours[start] || tours;
  const interestTours = interests.flatMap((i) => matchToursByInterest(i, areaList));
  const seen = new Set<string>();
  const uniqueInterestTours = interestTours.filter((t) => {
    if (seen.has(t.slug)) return false;
    seen.add(t.slug);
    return true;
  });

  const lines: string[] = [];
  const daysToPlan = Math.min(days, 7);

  for (let d = 1; d <= daysToPlan; d++) {
    lines.push(`## Day ${d}`);
    const tourForDay = uniqueInterestTours[d - 1] ?? areaList[(d - 1) % areaList.length] ?? null;

    if (tourForDay) {
      lines.push(`- Morning: ${tourForDay.summary}`);
      tourForDay.highlights.slice(0, 3).forEach((h) => lines.push(`- Visit: ${h}`));
      lines.push(`- Lunch: Local restaurant near ${tourForDay.area} (confirm with our team)`);
      if (tourForDay.itinerary.length > 0) {
        lines.push(`- Afternoon: ${tourForDay.itinerary[tourForDay.itinerary.length - 1].text}`);
      }
      lines.push(`- Evening: Return to hotel in ${tourForDay.area}. Rest and prepare for tomorrow.`);
    } else {
      lines.push(`- Morning: Explore ${start} at your own pace.`);
      lines.push(`- Lunch: Local cafe in ${start}.`);
      lines.push(`- Afternoon: Visit nearby markets and landmarks.`);
      lines.push(`- Evening: Dinner and rest in ${start}.`);
    }
    lines.push('');
  }

  lines.push('## Tips');
  lines.push('- Wear comfortable shoes and bring water — Cambodia can be hot, especially at temples.');
  lines.push('- Cover shoulders and knees when visiting pagodas and temples.');
  lines.push('- Prices are estimates; our team will confirm final pricing before booking.');
  lines.push('- Travelers: ' + travelers + '. Budget level: ' + budget + '.');
  if (notes) lines.push('- Special notes: ' + notes);

  return lines.join('\n');
}

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });

  const days = Math.min(21, Math.max(1, Number(b.days) || 3));
  const travelers = Math.min(30, Math.max(1, Number(b.travelers) || 2));
  const interests = Array.isArray(b.interests) ? b.interests.slice(0, 8).map((x: unknown) => String(x).slice(0, 30)) : [];
  const start = String(b.start ?? 'Siem Reap').slice(0, 40);
  const budget = String(b.budget ?? 'Mid-range').slice(0, 30);
  const notes = String(b.notes ?? '').slice(0, 800);

  const plan = buildPlan(days, travelers, interests, start, budget, notes);
  return NextResponse.json({ plan });
}
