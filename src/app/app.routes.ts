import { Routes } from '@angular/router';
import { Home } from '@pages/home/home';
//import { Contact } from '@pages/contact/contact.component';
import { localeResolver } from '@resolvers/locale';
import { localeGuard } from '@guards/locale';

export const routes: Routes = [
  {
    path: ':lang',
    canActivate: [localeGuard],
    resolve: {
      lang: localeResolver,
    },
    children: [
      { path: '', component: Home },
      //{ path: 'contact', component: Contact },
    ],
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'en',
  },
  {
    path: '**',
    redirectTo: 'en',
  },
];
