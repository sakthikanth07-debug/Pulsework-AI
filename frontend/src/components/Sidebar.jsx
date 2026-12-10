
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-60 shrink-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 text-slate-200 py-6 px-4 flex flex-col gap-1 border-r border-slate-800/80'>

      <p className='text-xs font-bold uppercase tracking-widest text-indigo-400 mb-4 px-3'>
        Menu
      </p>

      <Link to='/' className='px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-indigo-600/90 hover:text-white hover:shadow-sm transition-all duration-200'>
        Dashboard
      </Link>

      <Link to='/students' className='px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-indigo-600/90 hover:text-white hover:shadow-sm transition-all duration-200'>
        Students
      </Link>

      <Link to='/about' className='px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-indigo-600/90 hover:text-white hover:shadow-sm transition-all duration-200'>
        About
      </Link>

      <Link to='/settings' className='px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-indigo-600/90 hover:text-white hover:shadow-sm transition-all duration-200'>
        Settings
      </Link>

      <Link to='/ai-chat' className='px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-indigo-600/90 hover:text-white hover:shadow-sm transition-all duration-200'>
        AI Chat
      </Link>

      <Link to='/crash' className='mt-2 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-300 hover:bg-rose-600 hover:text-white transition-all duration-200'>
        Crash test
      </Link>

    </div>
  )
}

export default Sidebar
