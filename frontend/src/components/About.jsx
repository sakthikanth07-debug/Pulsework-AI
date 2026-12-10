
import React from 'react'

const About = () => {
  return (
    <div className='min-h-full bg-slate-50 p-6 md:p-10'>

      <div className='max-w-5xl mx-auto'>

        {/* Page Heading */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold tracking-tight text-slate-900'>
            About Us
          </h1>

          <p className='text-sm text-slate-500 mt-1.5'>
            Learn more about our Student Management System.
          </p>
        </div>

        {/* Main About Card */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200/80 p-8 md:p-10 mb-6'>

          <div className='flex items-center gap-4 mb-6'>

            <div className='w-14 h-14 flex items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 text-2xl font-bold'>
              S
            </div>

            <div>
              <h2 className='text-xl font-bold text-slate-900'>
                Student Management System
              </h2>

              <p className='text-xs text-indigo-600 font-semibold uppercase tracking-wide mt-1'>
                Smart • Simple • Efficient
              </p>
            </div>

          </div>

          <p className='text-sm text-slate-600 leading-7'>
            This is a student management system built using the MERN stack.
            It allows you to manage students and their details through
            an easy-to-use interface.
          </p>

          <p className='text-sm text-slate-600 leading-7 mt-3'>
            The application provides features to add new students, view
            student records, update existing information and delete
            records when necessary.
          </p>

        </div>

        {/* Technology Stack */}
        <div className='bg-white rounded-2xl shadow-sm border border-slate-200/80 p-8'>

          <h2 className='text-lg font-bold text-slate-900 mb-5'>
            Technology Stack
          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>

            <div className='p-5 rounded-xl bg-emerald-50/70 border border-emerald-200/70'>
              <h3 className='text-base font-bold text-emerald-700'>
                MongoDB
              </h3>
              <p className='text-sm text-slate-600 mt-1.5'>
                Database used to store student information.
              </p>
            </div>

            <div className='p-5 rounded-xl bg-slate-50 border border-slate-200'>
              <h3 className='text-base font-bold text-slate-800'>
                Express.js
              </h3>
              <p className='text-sm text-slate-600 mt-1.5'>
                Backend framework for handling API requests.
              </p>
            </div>

            <div className='p-5 rounded-xl bg-sky-50/70 border border-sky-200/70'>
              <h3 className='text-base font-bold text-sky-700'>
                React.js
              </h3>
              <p className='text-sm text-slate-600 mt-1.5'>
                Frontend library used to build the user interface.
              </p>
            </div>

            <div className='p-5 rounded-xl bg-emerald-50/70 border border-emerald-200/70'>
              <h3 className='text-base font-bold text-emerald-700'>
                Node.js
              </h3>
              <p className='text-sm text-slate-600 mt-1.5'>
                Runtime environment for the backend application.
              </p>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className='text-center mt-8 text-xs text-slate-400'>
          Built with the MERN Stack
        </div>

      </div>

    </div>
  )
}

export default About
