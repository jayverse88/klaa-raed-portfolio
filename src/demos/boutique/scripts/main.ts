/** Behaviour shared by every page of the Wahat demo. */
import { initDemo } from '../../shared/behaviour';
import { initBasket } from './basket';
import { initEstimators } from './estimator';
import { initLantern } from './lantern';

export function initWahat(): void {
  initDemo();
  initLantern();
  initBasket();
  initEstimators();
}
