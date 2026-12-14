/** Behaviour shared by every page of the Darb Voyages demo. */
import { initDemo } from '../../shared/behaviour';
import { initCountdowns, syncCalendar } from './calendar';

export function initVoyage(): void {
  syncCalendar();
  initCountdowns();
  initDemo();
}
