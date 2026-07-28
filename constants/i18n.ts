/**
 * Internationalization constants shared by the server and the client.
 *
 * The active language is stored in a cookie (rather than localStorage) so the
 * server can read it while rendering. That is what lets the root layout emit a
 * correct `<html lang>` and the right copy on the very first paint, with no
 * flash of the default language.
 */

import type { Language } from "@/types/i18n";

/** Name of the cookie holding the visitor's language preference. */
export const LANGUAGE_COOKIE = "portfolio-language";

/** Language used when no valid preference has been stored. */
export const DEFAULT_LANGUAGE: Language = "en";

/** Every language the template ships translations for. */
export const SUPPORTED_LANGUAGES: readonly Language[] = ["en", "vi"];

/** Cookie lifetime, in seconds (one year). */
export const LANGUAGE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * Narrows an untrusted cookie value to a supported `Language`.
 * Falls back to {@link DEFAULT_LANGUAGE} for missing or unknown values.
 */
export function resolveLanguage(value: string | undefined | null): Language {
  return SUPPORTED_LANGUAGES.includes(value as Language)
    ? (value as Language)
    : DEFAULT_LANGUAGE;
}
