//################################################################################################################
//###################### the old method i wrote ################################################################
//##########################################################################################################

// in this old method , i used local storage and the user data to make brouser know that the state is true or fale


// function to check authatication 
export function authCheck(){
    return localStorage.getItem('user')
}

// this function will take take data from user and put into the sign up section [ local storage and the databse ]
export async function signup(name , email , password){
      let user = {
        name : name,
        email : email,
        password : password,
      }

       localStorage.setItem('user',JSON.stringify(user))

      let data = await fetch('http://localhost:8080/users/create',{
        method : 'POST',
        headers : {
            'Content-Type' : 'application/json'
        },
        body : JSON.stringify(user)
      })
      let response = await data.json()
      console.log('the response is ',response);
      
}

