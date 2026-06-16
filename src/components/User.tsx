import React, { type FC } from 'react'
import type { Login, Name, Dob } from '../App'
interface User{
    name:Name 
    email:string 
    login:Login 
    phone:string 
    dob:Dob
}
const User:FC<User> = ({login, name, email, dob, phone}) => {
  return (
    <li key={login.uuid}>
        <div>
            <ul>
                <li>
                  Name: {name.first} {name.last}
                </li>
                <li>
                  Age: {dob.age}
                </li>
                <li>
                  Contact: 
                  <ul>
                    <li>
                      Email: {email}
                    </li>
                    <li>
                      phone: {phone}
                    </li>
                  </ul>
                </li>
            </ul>
        </div>
        <hr />
    </li>
  )
}

export default User