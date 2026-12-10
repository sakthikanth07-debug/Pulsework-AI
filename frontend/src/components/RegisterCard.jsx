import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const RegisterCard = (props) => {
  return (
    <div className='w-full max-w-sm'>
      <Card className='rounded-2xl border-slate-200/80 shadow-sm bg-white'>
        <CardHeader className='pb-2'>
          <CardTitle className='text-sm font-bold text-slate-900'>Student Information</CardTitle>
        </CardHeader>
        <CardContent className='text-xs flex flex-col gap-1.5 text-slate-500'>
          <p><span className='font-semibold text-slate-800'>Name:</span> {props.Name}</p>
          <p><span className='font-semibold text-slate-800'>Email:</span> {props.Email}</p>
          <p><span className='font-semibold text-slate-800'>Age:</span> {props.Age}</p>
          <p><span className='font-semibold text-slate-800'>Course:</span> {props.course || props.Course}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default RegisterCard