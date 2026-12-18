import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'shop', pathMatch: 'full' },
  {
    path: 'auth',
    title: 'Log in | Modimal',
    loadComponent: () => import('./pages/auth/auth.component').then(m => m.AuthComponent),
  },
  {
    path: 'shop',
    title: 'Shop All | Modimal',
    loadComponent: () => import('./pages/shop/shop.component').then(m => m.ShopComponent),
  },
  {
    path: 'product/:id',
    title: 'Product | Modimal',
    loadComponent: () =>
      import('./pages/product-details/product-details.component').then(m => m.ProductDetailsComponent),
  },
  {
    path: 'favourites',
    title: 'My Wish List | Modimal',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/favourites/favourites.component').then(m => m.FavouritesComponent),
  },
  {
    path: 'cart',
    title: 'Shopping Bag | Modimal',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent),
  },
  {
    path: 'checkout',
    title: 'Checkout | Modimal',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent),
  },
  { path: '**', redirectTo: 'shop' },
];