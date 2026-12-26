// Is a weekly/monthly agent due? GitHub starts scheduled runs hours late, so a run can slip past midnight and a
// whole day gets no run (Dec 1, 2026: Bookkeeper, Email Marketer and Competitor Scout were all skipped).
// So an agent is also due for a few days after its slot, until it has reported since that slot.
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const LATE = { weekly: 2, monthly: 7 }; // how many days late a missed slot is still worth running
export function slotDue(schedule, date, lastReport = "") {
  const w = schedule.match(/^weekly:([a-z]{3}(?:,[a-z]{3})*)$/), m = schedule.match(/^monthly:(\d{1,2})$/);
  if (!w && !m) return false;
  for (let back = 0; back <= (w ? LATE.weekly : LATE.monthly); back++) {
    const d = new Date(Date.parse(date + "T00:00:00Z") - back * 86400000), slot = d.toISOString().slice(0, 10);
    const hit = w ? w[1].split(",").includes(DAYS[d.getUTCDay()]) : d.getUTCDate() === Number(m[1]);
    if (hit) return back === 0 || lastReport < slot;
  }
  return false;
}
