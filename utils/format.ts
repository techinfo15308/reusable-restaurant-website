/** "17:00" -> "5 PM", "17:30" -> "5:30 PM" */
export function formatTime(time: string): string {
  const [hourStr, minuteStr] = time.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return minuteStr === "00"
    ? `${displayHour} ${period}`
    : `${displayHour}:${minuteStr} ${period}`;
}

/** "monday" -> "Monday" */
export function formatDayLabel(day: string): string {
  return day.charAt(0).toUpperCase() + day.slice(1);
}
