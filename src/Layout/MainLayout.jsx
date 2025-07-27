import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
import { createContext } from "react";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from "../../firebase.config";
import Swal from "sweetalert2";
import Menu from "../Components/Menu";
import Dropdown from "../Components/Dropdown";

export const valueContext = createContext();
const MainLayout = () => {
    const navigate = useNavigate();


// for signup ......................................

  const handleSignUp = (email,password,name,photo) => {
       createUserWithEmailAndPassword(auth,email,password)
        .then((userCredential) => {
            const user = userCredential.user;
            handleProfile({
                displayName: name,
                 photoURL: photo
            })
           Swal.fire({
            title: 'Success!',
            text: 'You have completed register successfully.',
            icon: 'success',
            confirmButtonText: 'OK'
          });
          navigate("/")
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage);
            console.log(errorCode);
          });
  };

// for login .........................................
  const handleLogin = (email,password) => {
     signInWithEmailAndPassword(auth, email, password)
     .then((userCredential) => {
       const user = userCredential.user;
       Swal.fire({
                   title: 'Success!',
                   text: 'You have completed Log in successfully.',
                   icon: 'success',
                   confirmButtonText: 'OK'
                 });
        navigate("/")         
     })
     .catch((error) => {
       const errorCode = error.code;
       const errorMessage = error.message;
       alert(errorMessage);
       console.log(errorCode);
     });
  };

//   for google .......................................

  const googleLogin =() => {
    const provider = new GoogleAuthProvider
      signInWithPopup(auth,provider)
   .then(user => {
    Swal.fire({
                       title: 'Success!',
                       text: 'You have completed Google Login successfully.',
                       icon: 'success',
                       confirmButtonText: 'OK'
                     });
    navigate("/") 


    const user_name = user.user.displayName ;
    const email = user.user.email ;
    const Image_url = user.user.photoURL;

    const newUsers = {user_name ,email,Image_url}
    
    // user post

    fetch('http://localhost:3000/users',{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(newUsers)
        })
        .then(res => res.json())
        .then(data => {
        })
  })
  .catch(error => {
      alert(error);
  })
  }

// for save user state ..........................................

const [userN,setUserN] = useState(null);

useEffect(()=>{
        onAuthStateChanged(auth, (currentUser) => {
            setUserN(currentUser)
            // console.log(currentUser);
            // if (currentUser) {
            //   // User is signed in, see docs for a list of available properties
            //   // https://firebase.google.com/docs/reference/js/auth.user
            //   const uid = currentUser.uid;
            //   // ...
            // } else {
            //   // User is signed out
            //   // ...
            // }
          });
    },[])

console.log(userN);


// for profile update ........................................
 
const handleProfile = (profileData) => {
        updateProfile(auth.currentUser,profileData ).then(() => {
          }).catch((error) => {
            console.log(error);
          });
          
    }
// for Logout .......................................................
//   for logout ....................................................

const handleLogout = () => {
    signOut(auth).then(() => {
        Swal.fire({
                                       title: 'warning!',
                                       text: 'You have completed Log out successfully.',
                                       icon: 'warning',
                                       confirmButtonText: 'OK'
                                     });
      }).catch((error) => {
        console.log(error);
      });
      navigate("/")  
 }

  const contextValues = {
     googleLogin,
     handleLogin,
     handleSignUp,
     handleLogout,
     userN
  }


  // for menu 

  const [menu ,setMenu] = useState(false);
      const handleMenu = () => { 
        setMenu(!menu)
      };

// for dashboard
 
  const [dashboard,setDashboard] = useState(false);
     const handleDash = () => {
         setDashboard(!dashboard)
     };

  return (
    <div>
      <valueContext.Provider value={contextValues}>
        <div className="fixed left-0 right-0 z-20">
          <NavBar handleMenu ={handleMenu} handleDash={handleDash}></NavBar>
        </div>
        <div className={ menu ? "fixed top-[70px] right-0 z-20" : "hidden"}>
               <Menu></Menu>
        </div>
        <div className={ dashboard ?'fixed top-[70px] right-0 z-30' :'hidden' }>
          <Dropdown  ></Dropdown>
        </div>
        <div className="min-h-[calc(100vh-240px)]  pt-[70px] ">
          <Outlet></Outlet>
        </div>
        <div>
          <Footer></Footer>
        </div>
      </valueContext.Provider>
    </div>
  );
};

export default MainLayout;
