import { Routes } from '@angular/router';
import { BuidingTypes } from './features/buiding-types/buiding-types';

export const routes: Routes = [
    // FIXED: Route paths should NOT have a leading slash '/' in the route definition
    // The leading slash is only used when navigating (e.g., router.navigate(['/data-binding']))
    // This route will match the URL: /data-binding
    {
        path: '',
        redirectTo: '/data-binding',
        pathMatch: 'full'
    },
    {
        path: 'data-binding',
        component: BuidingTypes,
    },
    // NOTE: To add a default route that redirects to /data-binding, uncomment below:
  
];
