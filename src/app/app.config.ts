import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { initializeApp } from "firebase/app";

// NgRx imports
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

// items reducer + effects
import { itemsReducer } from './pages/admin/items/state/items.reducer';
import { ItemsEffects } from './pages/admin/items/state/items.effects';

const firebaseConfig = {
  apiKey: "AIzaSyC_ipo21kL0HGBky76AgGIhhNhNn894vOg",
  authDomain: "angular-firebase-app-76190.firebaseapp.com",
  projectId: "angular-firebase-app-76190",
  storageBucket: "angular-firebase-app-76190.firebasestorage.app",
  messagingSenderId: "742559240980",
  appId: "1:742559240980:web:43fad2fa19ac27cf79a801"
};

const app = initializeApp(firebaseConfig);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),

    // NgRx
    provideStore({ items: itemsReducer }),
    provideEffects([ItemsEffects]),
    provideStoreDevtools() // при желании можно передать { maxAge:25 }
  ]
};
