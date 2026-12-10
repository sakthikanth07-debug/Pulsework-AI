import React, { useState, useEffect } from 'react'
import { Button } from '../components/ui/button'
import {
    getAllStudents,
    createStudent,
    updateStudentById,
    deleteStudentById
} from '../services/StudentApi'

function Students() {
    const [students, setStudents] = useState([])
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    })
    const [editId, setEditId] = useState(null)
    const [errorMessage, setErrorMessage] = useState("")

    const fetchStudents = async () => {
        try {
            setErrorMessage("")
            const data = await getAllStudents()
            setStudents(data)
        } catch (error) {
            console.error("Error fetching students:", error)
            setErrorMessage(error.response?.data?.message || "Failed to load students")
        }
    }

    useEffect(() => {
        fetchStudents();
    }, [])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            setErrorMessage("")
            const studentData = { ...formData, age: Number(formData.age) }

            if (editId) {
                await updateStudentById(editId, studentData)
            } else {
                await createStudent(studentData)
            }

            setFormData({ name: "", email: "", department: "", age: "" })
            setEditId(null)
            fetchStudents()
        } catch (error) {
            console.error("Error submitting form:", error)
            setErrorMessage(error.response?.data?.message || "Failed to save student")
        }
    }

    const handleCancel = () => {
        setFormData({ name: "", email: "", department: "", age: "" })
        setEditId(null)
        setErrorMessage("")
    }

    const handleEdit = (s) => {
        setFormData({
            name: s.name,
            email: s.email,
            department: s.department,
            age: s.age
        })
        setEditId(s._id)
        setErrorMessage("")
    }

    const handleDelete = async (id) => {
        try {
            setErrorMessage("")
            await deleteStudentById(id)
            fetchStudents()
        } catch (error) {
            console.error("Error in deleting:", error)
            setErrorMessage(error.response?.data?.message || "Failed to delete student")
        }
    }

    return (
        <div className='w-full min-h-full bg-slate-50 p-6 md:p-10'>

            <div className='max-w-6xl mx-auto'>

                {/* Page Heading */}
                <div className='mb-8'>
                    <h1 className='text-3xl font-bold tracking-tight text-slate-900'>
                        Student Management
                    </h1>
                    <p className='text-sm text-slate-500 mt-1.5'>
                        Manage student records, details and information.
                    </p>
                </div>

                {/* Student Form */}
                {errorMessage && (
                    <div className='mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700'>
                        {errorMessage}
                    </div>
                )}

                <div className='w-full bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 md:p-8 mb-8'>

                    <h2 className='text-lg font-bold text-slate-900 mb-6'>
                        {editId ? "Update Student" : "Add New Student"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                            <div>
                                <label className='block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2'>
                                    Student Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder='Enter student name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className='w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2'>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder='Enter email address'
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className='w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2'>
                                    Department
                                </label>
                                <input
                                    type="text"
                                    name="department"
                                    placeholder='Enter department'
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                    className='w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-2'>
                                    Age
                                </label>
                                <input
                                    type="number"
                                    name="age"
                                    placeholder='Enter age'
                                    value={formData.age}
                                    onChange={handleChange}
                                    min="18"
                                    max="50"
                                    required
                                    className='w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition'
                                />
                            </div>

                        </div>

                        <div className='flex flex-wrap gap-3 mt-7'>

                            <Button
                                type="submit"
                                className='h-11 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-600/20 transition cursor-pointer'
                            >
                                {editId ? "Update Student" : "Add Student"}
                            </Button>

                            {editId && (
                                <Button
                                    variant="secondary"
                                    type="button"
                                    onClick={handleCancel}
                                    className='h-11 px-6 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold cursor-pointer'
                                >
                                    Cancel
                                </Button>
                            )}

                        </div>

                    </form>
                </div>

                {/* Students Table */}
                <div className='w-full bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 md:p-8'>

                    <div className='flex justify-between items-center mb-6'>
                        <div>
                            <h2 className='text-lg font-bold text-slate-900'>
                                Students List
                            </h2>
                            <p className='text-xs font-medium text-slate-500 mt-1'>
                                Total Students: {students.length}
                            </p>
                        </div>
                    </div>

                    <div className='overflow-x-auto rounded-xl border border-slate-200'>

                        <table className='w-full text-left border-collapse'>

                            <thead>
                                <tr className='bg-slate-900 text-slate-100 text-xs uppercase tracking-wider'>
                                    <th className='px-5 py-3.5 font-semibold'>Name</th>
                                    <th className='px-5 py-3.5 font-semibold'>Email</th>
                                    <th className='px-5 py-3.5 font-semibold'>Department</th>
                                    <th className='px-5 py-3.5 font-semibold'>Age</th>
                                    <th className='px-5 py-3.5 font-semibold text-center'>Actions</th>
                                </tr>
                            </thead>

                            <tbody className='divide-y divide-slate-200 text-sm'>

                                {students.map((s) => (
                                    <tr
                                        key={s._id}
                                        className='hover:bg-indigo-50/40 transition-colors'
                                    >
                                        <td className='px-5 py-4 font-semibold text-slate-900'>
                                            {s.name}
                                        </td>

                                        <td className='px-5 py-4 text-slate-600'>
                                            {s.email}
                                        </td>

                                        <td className='px-5 py-4 text-slate-600'>
                                            {s.department}
                                        </td>

                                        <td className='px-5 py-4 text-slate-600'>
                                            {s.age}
                                        </td>

                                        <td className='px-5 py-4'>
                                            <div className='flex justify-center gap-2'>

                                                <Button
                                                    onClick={() => handleEdit(s)}
                                                    className='h-8 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer'
                                                >
                                                    Edit
                                                </Button>

                                                <Button
                                                    variant="destructive"
                                                    onClick={() => handleDelete(s._id)}
                                                    className='h-8 px-3.5 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 text-xs font-semibold cursor-pointer'
                                                >
                                                    Delete
                                                </Button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {students.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className='p-10 text-center text-sm text-slate-500'>
                                            No students found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Students
