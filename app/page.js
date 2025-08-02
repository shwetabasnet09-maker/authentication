import React from 'react'
import Login from './component/login'
import MFASetup from './component/mfa-setup'
import MFAVerify from './component/mfa-verify'



const page = () => {
  return (
    <div>
      <Login/>
      <MFASetup/>
      <MFAVerify/>
    </div>
  )
}

export default page