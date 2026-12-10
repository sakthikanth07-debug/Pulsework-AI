import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import studentSchema from '../lib/studentSchema'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Label } from './ui/label'

const StudentForm = ({ addOn }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(studentSchema) })

  const submit = (data) => {
    addOn(data)
    reset()
  }
  return (
    <div className="w-full max-w-sm">
      <Card className="rounded-2xl border-slate-200/80 shadow-sm bg-white">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-bold text-slate-900">Register Student</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-3.5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name" className="text-xs font-semibold text-slate-700">Name</Label>
              <Input id="name" {...register("Name")} placeholder="Name" className="h-10 rounded-xl border-slate-200 bg-slate-50/70 focus-visible:bg-white focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20" />
              {errors.Name && <p className="text-xs text-rose-600">{errors.Name.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-slate-700">Email</Label>
              <Input id="email" {...register("Email")} placeholder="Email" type="email" className="h-10 rounded-xl border-slate-200 bg-slate-50/70 focus-visible:bg-white focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20" />
              {errors.Email && <p className="text-xs text-rose-600">{errors.Email.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="age" className="text-xs font-semibold text-slate-700">Age</Label>
              <Input id="age" {...register("Age")} placeholder="Age" type="number" className="h-10 rounded-xl border-slate-200 bg-slate-50/70 focus-visible:bg-white focus-visible:border-indigo-500 focus-visible:ring-indigo-500/20" />
              {errors.Age && <p className="text-xs text-rose-600">{errors.Age.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="course" className="text-xs font-semibold text-slate-700">Course</Label>
              <select
                id="course"
                {...register("course")}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1 text-sm text-slate-900 outline-none focus-visible:bg-white focus-visible:border-indigo-500 focus-visible:ring-3 focus-visible:ring-indigo-500/20 transition"
              >
                <option value="MERN">MERN</option>
                <option value="C++">C++</option>
                <option value="PYTHON">PYTHON</option>
                <option value="JAVA">JAVA</option>
              </select>
              {errors.course && <p className="text-xs text-rose-600">{errors.course.message}</p>}
            </div>

            <Button type="submit" className="w-full h-10 mt-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-sm shadow-indigo-600/20 cursor-pointer">Submit</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default StudentForm