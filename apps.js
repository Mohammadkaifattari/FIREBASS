import { getAuth,  onAuthStateChanged,  signInWithEmailAndPassword  } from "./config.js";

const auth = getAuth();

window.signin = (event) =>{
  event.preventDefault()
  var email = document.getElementById("given-email")
  var password = document.getElementById("given-password")

 
 
  signInWithEmailAndPassword(auth, email.value, password.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
     window.location.href = "./dashboard.html"
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });


}
function getUser() {
  const auth = getAuth();
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            console.log("ye user login he abhi", user)
            setTimeout(() => {
                window.location.href = "./dashboard.html"
            }, 6000);
            // ...
        } else {
            // User is signed out
            console.log("ye user login nahi he abhi")
            // ...
        }
    });
}



getUser()

export{
    getUser
}