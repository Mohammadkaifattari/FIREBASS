import { createUserWithEmailAndPassword, getAuth, doc, setDoc, db } from "./config.js";
import { getUser } from "./apps.js"
const auth = getAuth();
window.signUp = (event) => {
  event.preventDefault()

  var email = document.getElementById("email")
  var password = document.getElementById("password")
  let firstName = document.getElementById("firstName")
  let lastName = document.getElementById("lastName")

  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {
      // Signed up 
      const user = userCredential.user;
      saveDataToDb(firstName, lastName, email, user.uid)
      console.log(user, 'working good')
      // ...
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      console.log(errorMessage, "problem ")
      // ..
    });

}


async function saveDataToDb(firstName, lastName, email, userId) {
  console.log("running", firstName.value, lastName.value, email.value,)
  await setDoc(doc(db, "users", userId), {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    userId: userId,
    friends : [] ,
    sendrequest : [],
    

  });
  email.value = ''
}


getUser()