
import { useState,useEffect } from 'react'
import { authCheck , signup } from './assets/login'


function app(){


// setting updates
// auth update 
let [auth,setauth] = useState(false)
let [signupLoading,setsLoading] = useState(false)
let [sucessLoading,setSucessLoading] = useState(false)
// the user data updates 
let [username,setname] = useState('')
let [useremail,setemail] =  useState('')
let [userpass,setpass] = useState('')

let SignupAndwait = async ()=>{
   setsLoading(true)
   await signup(username,useremail,userpass)
   setsLoading(false)
   setSucessLoading(true)

   setTimeout(() => {
    location.reload()
   }, 3000);
}


//rendering the aUTH and return true and false according to it 
useEffect(()=>{
   let theLoginValue = authCheck()
   setauth(theLoginValue)
   
},[])

if( auth ) return (<h1>you are loggned in</h1>)


  return(
    <>
   {signupLoading ?
  (<h1>loading</h1>)
  :
 sucessLoading ? 
      (<>
      <div className='sucess'>
        <h2>your account has been created</h2>
      </div>
      </>)
      :
      (<>
        <div className='loginPart'>
          <div className='imgPart'><img src='logo.png' alt='logo' className='logo'/></div>
          <div className='formpart'>
            <h2>Sign up</h2>
          <div className='form'>
             <input type='name' placeholder='name ' value={username} onChange={(e)=>{setname(e.target.value)}}/>
             <input type='email' placeholder='email ' value={useremail} onChange={(e)=>{setemail(e.target.value)}}/>
             <input type='password' placeholder='password ' maxLength={8} value={userpass} onChange={(e)=>{
              setpass(e.target.value)}}/>
             <button className='submit' onClick={SignupAndwait}>submit</button>
          </div>
          <div className='linkpart'>
            <a href='#'>already have an account</a>
          </div>

          </div>
        </div>
    </>)

  }
    </>
  )
}

export default app