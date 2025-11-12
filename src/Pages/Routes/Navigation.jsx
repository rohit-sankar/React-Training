import React from 'react'
import {Routes , Route} from 'react-router-dom'
import Login from '../../components/Login/Login'
import Dashboard from '../Dashboard/Dashboard'
import PrivateRoutes from './PrivateRoutes'

function Navigation() {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/dashboard' element={<Dashboard />} />
        </Routes>
      
    </div>
  )
}

export default Navigation
