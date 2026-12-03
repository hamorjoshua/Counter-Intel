const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function dateOf(day) {
  return dateFormat.format(new Date(Date.UTC(1951, 10, 18 + day)));
}

export function lastFilingDay(report) {
  if (report.eventDay == null) return null;
  return report.eventDay - report.reviewDays - 1;
}

export function filingDeadline(report, today) {
  const day = lastFilingDay(report);
  if (day === null) return 'No dated deadline';
  if (report.decision && report.decision.delay == null) return 'Filing deadline unrecorded';
  if (!report.decision && day === today) return 'File today';
  if (!report.decision && day === today + 1) return 'File tomorrow';
  const date = dateOf(day).split(' ').slice(0, 2).join(' ');
  const missed = !report.decision && day < today ? ' · Too late for HQ to act' : '';
  return 'File by ' + date + missed;
}
