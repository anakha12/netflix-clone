import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBz4tN3lZIStNXreIBLpC58pU03QHb28lI",
  authDomain: "netflix-clone-4a39a.firebaseapp.com",
  projectId: "netflix-clone-4a39a",
  storageBucket: "netflix-clone-4a39a.firebasestorage.app",
  messagingSenderId: "358287377377",
  appId: "1:358287377377:web:da3b777e00be53610208a0"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const db=getFirestore(app)

const signUp=async (name,email,password)=>{
    try{
        const res=await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,"user"),{
            uid: user.uid,
            name,
            authProvider:'local',
            email,
        })
    }catch (error){
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}

const login=async (email,password)=>{
    try {
       await signInWithEmailAndPassword(auth,email,password) 
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(' '))
    }
}
const logout=async()=>{
    signOut(auth);

}

export {auth,db,login,signUp,logout};