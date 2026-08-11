/**
 * Configuração do Firebase — Ponto Ligeirinho
 *
 * Inicializa o app Firebase e exporta a instância do Firestore.
 * As credenciais são lidas de variáveis de ambiente (.env.local).
 */

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase usando variáveis de ambiente do Vite
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig);

// Exporta a instância do Firestore para uso nos serviços
export const db = getFirestore(app);

export default app;
