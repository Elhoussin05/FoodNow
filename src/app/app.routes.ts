import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./tabs/tabs.page').then((m) => m.TabsPage),
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
      { path: 'search', loadComponent: () => import('./pages/search/search.page').then((m) => m.SearchPage) },
      { path: 'cart', loadComponent: () => import('./pages/cart/cart.page').then((m) => m.CartPage) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.page').then((m) => m.ProfilePage) },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: 'restaurant/:id', 
    loadComponent: () => import('./pages/restaurant/restaurant').then((m) => m.RestaurantPage) 
  },
  { path: 'dish/:id', 
    loadComponent: () => import('./pages/dish/dish').then((m) => m.DishPage) 
  },
   { path: 'guia-estil', 
    loadComponent: () => import('./pages/guia-estil/guia-estil').then((m) => m.GuiaEstil) 
  },
  { path: '**', redirectTo: '' },
];
