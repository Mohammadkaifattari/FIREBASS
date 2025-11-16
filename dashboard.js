import { getAuth,  getDoc,  getDocs,  onAuthStateChanged, signOut ,db, collection  } from "./config.js";

const userNameDisplay = document.getElementById("user-name");
const auth = getAuth();
async function data(){
  const querySnapshot = await getDocs(collection(db, "users"));
  querySnapshot.forEach((doc) => {
    console.log(` ye data he > ${doc.id} => ${doc.data()}`);
  });

  
}
function getUser() {
  
    onAuthStateChanged(auth , async (user) => {
        if (user) {
            // User is signed in, see docs for a list of available properties
            // https://firebase.google.com/docs/reference/js/auth.user
            const uid = user.uid;
            console.log("ye user login he abhi", user )
          

              const userRef = doc(db, "users", user.uid)

              console.log(userRef);
              
              
      const userSnap = await getDocs(userRef);

        
  const querySnapshot =  getDocs(collection(db, "users"));
querySnapshot.forEach((doc) => {
  console.log(`${doc.id} => ${doc.data()}`);
});
userNameDisplay.innerText = `${data.firstName} ${data.lastName}`;
      
           
            // ...
        } else {
            // User is signed out
            console.log("ye user login nahi he abhi")
            window.location.href = './login.html'
            // ...
        }
    });
}



getUser()


window.logout = () =>{
   const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      alert("You have been logged out.");
      window.location.href = "./index.html"; // redirect to login page
    } catch (error) {
      console.error("Error signing out:", error);
    }
  });
}}

logout();
