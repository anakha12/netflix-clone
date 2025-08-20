import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import { login,signUp } from '../../firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif'

function Login() {

  const [signState,setSignState]=useState('Sign In');
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [load,setLoad]=useState(false)

  const user_auth = async (event) => {
    event.preventDefault();
    setLoad(true); // Start loading
    
    try {
      if (signState === 'Sign In') {
        await login(email, password);
      } else {
        await signUp(name, email, password);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoad(false); 
    }
  };
  
  return (
    load?<div className="login-spinner">
      <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={logo} className='login-logo' alt="" />
      <div className="login-form">
      <h1>{signState}</h1>
        <form action="">
          {signState==='Sign Up'?<input value={name} onChange={(e)=>{setName(e.target.value)}} 
          type="text" placeholder='Your name'/>:<></>}
          <input value={email} onChange={(e)=>{setEmail(e.target.value)}}  
          type="email" placeholder='Your email'/>
          <input value={password} onChange={(e)=>{setPassword(e.target.value)}}  
          type="password" placeholder='Password'/>
          <button onClick={user_auth} type='submit'>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" />
              <label htmlFor="">Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>
         
        </form>
        <div className="form-switch">
          {signState==='Sign In'? <p>New to Netflix? <span onClick={()=>{setSignState('Sign Up')}}>Sign Up Now</span></p>
                                :<p>Already have account? <span onClick={()=>{setSignState('Sign In')}}>Sign In Now</span></p>}
    
        </div>
      </div>
    </div>
  )
}

export default Login
