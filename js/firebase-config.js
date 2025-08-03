
    
  
  // Importação das funções do Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAPUQGrQIBvRAgrmCISO3QWkjWiABQDa8c",
    authDomain: "scla-55d8d.firebaseapp.com",
    databaseURL: "https://scla-55d8d-default-rtdb.firebaseio.com",
    projectId: "scla-55d8d",
    storageBucket: "scla-55d8d.firebasestorage.app",
    messagingSenderId: "566868480475",
    appId: "1:566868480475:web:71e8b4896cfa3517d697fe",
    measurementId: "G-JX2VM72CEY"
  };


// Inicializando o Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

// Exportando as instâncias para serem usadas em outros módulos
export { auth, database };

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  



