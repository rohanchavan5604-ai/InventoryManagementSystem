import React, { Children } from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({children}) {

    let isloggedin= JSON.parse(localStorage.getItem("isloggedin"))

    if(isloggedin){
        return children;
    }else{
        return <Navigate to="/login"></Navigate>
    }

  return (
    <div>

    </div>
  )
}
