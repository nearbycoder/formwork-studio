/**
 * Links that depend on configuration (scheduler, portal, documents).
 */
import { site } from '../site.config';
import { url } from './url';

/** True for absolute http(s) links. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

/** Where "Schedule a call" buttons go: the external scheduler, or the contact page if none is set. */
export const scheduleHref: string = site.scheduler.url ? site.scheduler.url : url('/contact/');
export const scheduleIsExternal = isExternal(scheduleHref);

/** Resolve a configurable link that may be internal ("/documents/…") or external. */
export function configHref(href: string): string {
  return isExternal(href) ? href : url(href);
}
