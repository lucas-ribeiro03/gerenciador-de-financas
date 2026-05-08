import { format, parseISO, startOfDay, endOfDay, subDays, addDays, differenceInCalendarDays } from "date-fns";
import { ptBR } from "date-fns/locale";

/**
 * Format date to dd/MM/yyyy (Brazilian format)
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, "dd/MM/yyyy", { locale: ptBR });
}

/**
 * Parse string in dd/MM/yyyy format to Date
 */
export function parseDate(dateString: string): Date {
  // Expects dd/MM/yyyy
  const [day, month, year] = dateString.split("/").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Get start of day (00:00:00) for a given date
 */
export function startOfDayDate(date: Date | string): Date {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return startOfDay(dateObj);
}

/**
 * Get end of day (23:59:59.999) for a given date
 */
export function endOfDayDate(date: Date | string): Date {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return endOfDay(dateObj);
}

/**
 * Subtract days from a date
 */
export function subDaysDate(date: Date | string, days: number): Date {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return subDays(dateObj, days);
}

/**
 * Add days to a date
 */
export function addDaysDate(date: Date | string, days: number): Date {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return addDays(dateObj, days);
}

/**
 * Calculate difference in days between two dates (calendar days)
 */
export function diffInDays(dateLeft: Date | string, dateRight: Date | string): number {
  const left = typeof dateLeft === "string" ? parseISO(dateLeft) : dateLeft;
  const right = typeof dateRight === "string" ? parseISO(dateRight) : dateRight;
  return differenceInCalendarDays(left, right);
}