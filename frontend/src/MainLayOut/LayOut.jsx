import React from 'react'
import { Outlet } from 'react-router-dom'

export default function LayOut() {
  return (
    <div>
      <Outlet />
    </div>
  )
}
