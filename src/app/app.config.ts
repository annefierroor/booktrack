import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideFirebaseApp(() => initializeApp({
      projectId: "booktrack-2025",
      appId: "1:191025805486:web:135c6fa6831d5c9d93953f",
      storageBucket: "booktrack-2025.firebasestorage.app",
      apiKey: "AIzaSyDLBDRusTv1oKwWBntHVAqTlfGvsTp1gm0",
      authDomain: "booktrack-2025.firebaseapp.com",
      messagingSenderId: "191025805486"
    })),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore())
  ]
};