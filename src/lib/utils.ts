import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind class strings so that later (caller-supplied) utilities
 * deterministically win over earlier (component-default) ones for the same
 * CSS property. Without this, conflicting utilities (e.g. a variant's
 * `dark:bg-white` vs an override's `dark:bg-black`) resolve by stylesheet
 * order rather than intent — which is what caused white-on-white buttons.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(' '))
}
