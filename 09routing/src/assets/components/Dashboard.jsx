import React from 'react'
import { Outlet } from 'react-router-dom'

const dashboard = () => {
  return (
    <div>
      dashboard page
      <Outlet/>
    </div>
  )
}

export default dashboard
