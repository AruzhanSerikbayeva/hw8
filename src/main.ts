import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';

import { App } from './app/app';
import { routes } from './app/app.routes';
import { environment } from './environments/environment';

bootstrapApplication(App, {
  providers: [
    // 1️⃣ Инициализируем Firebase App
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    
    // 2️⃣ Инициализируем Auth после Firebase App
    provideAuth(() => getAuth()),

    // 3️⃣ Роутер
    provideRouter(routes),

    // 4️⃣ HttpClient
    provideHttpClient()
  ]
}).catch(err => console.error(err));



