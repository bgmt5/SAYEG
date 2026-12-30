export function payment(monthlyMAD, previousMonthNoticeHours = []) {
  if (!Number.isFinite(monthlyMAD) || monthlyMAD < 0) throw new RangeError('Invalid monthly price')
  return previousMonthNoticeHours.reduce((total, hours) => {
    if (!Number.isFinite(hours) || hours < 0) throw new RangeError('Invalid notice period')
    return total + (hours < 48 ? 30 : 15)
  }, monthlyMAD)
}
