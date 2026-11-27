import { Router, type Route } from '@vaadin/router';
import '@/pages/home-page';
import '@/pages/not-found-page';

const routes: Route[] = [
  { path: '/', component: 'home-page' },
  { path: '(.*)', component: 'not-found-page' },
];

export function initRouter(outlet: HTMLElement): Router {
  const router = new Router(outlet);
  void router.setRoutes(routes);
  return router;
}
