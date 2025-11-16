// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAuth , createUserWithEmailAndPassword ,onAuthStateChanged ,signInWithEmailAndPassword ,signOut } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
  import { getFirestore, setDoc, doc, collection, query, where, getDocs , getDoc  , arrayUnion } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
   const firebaseConfig = {
    apiKey: "AIzaSyCtaAeFwHgeXioFfSasr6pgi9uhAZtkU04",
    authDomain: "taytay-paplu.firebaseapp.com",
    projectId: "taytay-paplu",
    storageBucket: "taytay-paplu.firebasestorage.app",
    messagingSenderId: "924298031953",
    appId: "1:924298031953:web:2263d83004daef38081970",
    measurementId: "G-X143CMDFG3"
  };
  

 const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

  export{ getAuth ,
     createUserWithEmailAndPassword ,
     onAuthStateChanged ,
     signInWithEmailAndPassword ,
     signOut ,
     getFirestore,
      setDoc,
       doc,
        collection,
         query,
          where,
           getDocs ,
            getDoc  ,
             arrayUnion,
             db
      
      


  }