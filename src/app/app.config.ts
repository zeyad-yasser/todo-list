import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp} from '@angular/fire/app';
import { provideFirestore, getFirestore  } from '@angular/fire/firestore';
import { routes } from './app.routes';
import {provideNativeDateAdapter} from '@angular/material/core';


const firebaseConfig = {

  apiKey: "AIzaSyCK8gd2ow9i6Q58c0Bg8MQCbc1Q7qJFm9A",
  authDomain: "todo-project-5ac91.firebaseapp.com",
  projectId: "todo-project-5ac91",
  storageBucket: "todo-project-5ac91.firebasestorage.app",
  messagingSenderId: "489628752282",
  appId: "1:489628752282:web:960ef2b76d894befecc223",
  measurementId: "G-C8HD8TXTKW"

};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(()=> initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideNativeDateAdapter()
  ],
};
