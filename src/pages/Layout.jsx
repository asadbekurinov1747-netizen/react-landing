import React from 'react'
import { ComplexNavbar} from '../components/Navbar'

const Layout = () => {
  return (
    <div>
        <ComplexNavbar/>
        <Outlet/>
    </div>
  )
}

export default Layout