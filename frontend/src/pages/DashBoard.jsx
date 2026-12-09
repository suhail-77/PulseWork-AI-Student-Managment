
import { useState, useEffect } from 'react'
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
    socket.connect();

    socket.on("connect", () => {
        console.log("Connected:", socket.id);
    });

    socket.on("connect_error", (error) => {
        console.log("Socket error:", error.message);
    });

    return () => {
        socket.off("connect");
        socket.off("connect_error");
        socket.disconnect();
    };
}, []);

    

    return (
        <div className='flex-1 p-6 flex flex-col gap-6'>

            <h1 className='text-xl font-semibold tracking-tight'>
                Dashboard
            </h1>

            <h3 className='text-sm px-2.5 py-1 rounded-full'>
                Student count: {students.length}
            </h3>

            <p>Check the browser console for Socket.IO connections.</p>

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
