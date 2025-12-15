import React, { useState } from 'react'
import logo from "../assets/logo.png"
import Navbar from './Navbar'

import ThemeSwitcher from './ThemeSwic'

function Header() {
   
  return (
 <div className="flex items-center justify-between w-full px-8">
  <div className="w-30 h-30">
    <img src={logo} alt="logo" />
  </div>
  <Navbar />
 <div className="flex items-center gap-3">
   <ThemeSwitcher />

            
  </div>
</div>

  )
}

export default Header



