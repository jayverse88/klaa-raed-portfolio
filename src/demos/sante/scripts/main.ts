/** Behaviour shared by every page of the Itri demo. */
import { initDemo } from '../../shared/behaviour';
import { initStatus } from './status';

export function initItri(): void {
  initStatus();
  initDemo();
}
