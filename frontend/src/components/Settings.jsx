
import React from 'react'

const Settings = () => {
  return (
    <div className='min-h-full bg-slate-50 p-6 md:p-10'>

      <div className='max-w-5xl mx-auto'>

        {/* Heading */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold tracking-tight text-slate-900'>
            Settings
          </h1>

          <p className='text-sm text-slate-500 mt-1.5'>
            Manage your application preferences and information.
          </p>
        </div>

        {/* Application Information */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 md:p-8 mb-6'>

          <div className='flex items-center gap-4 mb-6'>
            <div className='w-12 h-12 flex items-center justify-center rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 text-xl'>
              ⚙
            </div>

            <div>
              <h2 className='text-lg font-bold text-slate-900'>
                Application Information
              </h2>

              <p className='text-xs text-slate-500 mt-0.5'>
                About your student management application
              </p>
            </div>
          </div>

          <div className='space-y-3'>

            <div className='p-4 rounded-xl bg-slate-50 border border-slate-200/70'>
              <p className='text-xs font-medium text-slate-500 mb-1'>
                Application Name
              </p>
              <p className='text-sm font-semibold text-slate-900'>
                Student Management System
              </p>
            </div>

            <div className='p-4 rounded-xl bg-slate-50 border border-slate-200/70'>
              <p className='text-xs font-medium text-slate-500 mb-1'>
                Technology Stack
              </p>
              <p className='text-sm font-semibold text-slate-900'>
                MongoDB, Express.js, React.js, Node.js
              </p>
            </div>

            <div className='p-4 rounded-xl bg-slate-50 border border-slate-200/70'>
              <p className='text-xs font-medium text-slate-500 mb-1'>
                Application Version
              </p>
              <p className='text-sm font-semibold text-slate-900'>
                Version 1.0.0
              </p>
            </div>

          </div>
        </div>

        {/* Description */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 md:p-8'>

          <h2 className='text-lg font-bold text-slate-900 mb-3'>
            About This Application
          </h2>

          <p className='text-sm text-slate-600 leading-7'>
            This is a student management system built using the MERN stack.
            It allows you to manage students and their details through
            an easy-to-use interface. You can add, view, update and delete
            student records efficiently.
          </p>

        </div>

      </div>

    </div>
  )
}

export default Settings
