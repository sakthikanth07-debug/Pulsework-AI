
import React, { useState, useEffect } from 'react'
import RegisterCard from '../components/RegisterCard'
import StudentForm from '../components/StudentForm'
import socket from '../services/socket.js'

const DashBoard = () => {

    const [students, setStudents] = useState([])

    useEffect(() => {
        document.title = `Student Count: ${students.length}`
    }, [students])

    const addStudent = (student) => {
        setStudents((previousStudents) => [...previousStudents, student])
    }

   useEffect(() => {
    const handleConnect = () => {
        console.log("Connected:", socket.id);
    };

    const handleConnectError = (error) => {
        console.log("Socket error:", error.message);
    };

    socket.on("connect", handleConnect);
    socket.on("connect_error", handleConnectError);
    socket.connect();

    return () => {
        socket.off("connect", handleConnect);
        socket.off("connect_error", handleConnectError);
        socket.disconnect();
    };
}, []);

    

    return (
        <div className='flex-1 min-h-full bg-slate-50 p-6 md:p-10 flex flex-col gap-6'>

            <div className='flex flex-wrap items-center justify-between gap-3'>
                <h1 className='text-3xl font-bold tracking-tight text-slate-900'>
                    Dashboard
                </h1>

                <h3 className='text-xs font-semibold px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200'>
                    Student count: {students.length}
                </h3>
            </div>

            <p className='text-sm text-slate-500'>Check the browser console for Socket.IO connections.</p>

            <div className='flex flex-wrap items-start gap-6'>

                <StudentForm addOn={addStudent} />

                <div className='flex flex-col gap-3'>
                    {students.map((s, index) => (
                        <RegisterCard key={index} {...s} />
                    ))}
                </div>

            </div>

        </div>
    )
}

export default DashBoard
