import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='bg-slate-900 text-white py-4 shadow-sm'>
      <div className='mx-auto flex w-full max-w-5xl items-center justify-center gap-6 text-sm font-semibold uppercase tracking-wide'>
        <NavLink className='rounded-full px-4 py-2 transition hover:bg-slate-700' to="/">
          Home
        </NavLink>
        <NavLink className='rounded-full px-4 py-2 transition hover:bg-slate-700' to="pastes">
          Pastes
        </NavLink>
      </div>
    </div>
  )
}

export default Navbar
