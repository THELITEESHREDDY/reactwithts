import axios from 'axios';
import React, { useEffect, useState, type FC } from 'react'

import User from './components/User.tsx';
import type { AppProps, Users } from './App.types.ts';



const App:FC<AppProps> = ({title}) => {
  const [users, setUsers] = useState<Users[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
    const getData = async () =>{
      
      try {
        setIsLoading(true);
        const {data} = await axios.get('https://randomuser.me/api/?results=15')
        
        const {results} = data
        
        setUsers(results)  
        console.log(results)
      } catch (error) {
        console.log(error)
      }finally{
        setIsLoading(false)
      }
      
    }
    getData();
  },[]);

  if(isLoading)
  {
    return <h1>Loading..</h1>
  }
  return (
    <div> 
      <h1>{title}</h1>
      <ul>
      {users.map( (user) =>{
        return (
          <User 
            key={user.login.uuid}
            login={user.login} 
            email={user.email} 
            name={user.name} 
            phone={user.phone} 
            dob={user.dob}
          />  
        
        )
      })}
      </ul>
    </div>
  )
}

export default App