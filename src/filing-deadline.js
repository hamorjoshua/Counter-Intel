import { pack } from './current-city.js';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function dateOf(day) {
  return dateFormat.format(new Date(pack.epoch + day * 86400000));
}

const shortDate = day => dateOf(day).split(' ').slice(0, 2).join(' ');

export function lastFilingDay(report) {
  if (report.eventDay == null) return null;
  return report.eventDay - report.reviewDays - 1;
}

export function filingDeadline(report, today, { compact = false } = {}) {
  const day = lastFilingDay(report);
  if (day === null) return 'No dated deadline';
  if (day === today) return 'File today';
  if (day === today + 1) return 'File tomorrow';
  const date = 'File by ' + shortDate(day);
  if (day >= today) return date;
  return date + (compact ? ' · Too late' : ' · Too late for HQ to act');
}

export function reportTiming(report, today) {
  if (!report.decision) return filingDeadline(report, today);
  const label = report.decision.disposition === 'archive' ? 'Archived' : 'Filed';
  const finding = report.outcome ? (report.outcome.truth ? 'Claim confirmed' : 'Claim contradicted') : 'Awaiting finding';
  return label + ' ' + shortDate(report.decision.day) + ' · ' + finding;
}

export function expectedReturn(report, name, day, uncertain = false) {
  const deadline = lastFilingDay(report);
  const late = deadline !== null && (!report.decision || report.decision.delay != null) && day > deadline;
  const date = shortDate(day);
  if (uncertain) return `The ${name} may arrive on ${date}${late ? ', after your filing deadline' : ''}.`;
  if (late) return `The ${name} (${date}) comes after your filing deadline.`;
  return `The ${name} is expected on ${date}.`;
}
