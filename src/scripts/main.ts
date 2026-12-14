import { initHeader } from './header';
import { initMenu } from './menu';
import { initMotion } from './motion';
import { initTransitions } from './transitions';

export function initApp(): void {
  initHeader();
  initMenu();
  initTransitions();
  initMotion();
}
