
import { useState, useEffect } from 'react'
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

    const fetchStudents = async () => {
        try {
            const data = await getAllStudents()
            setStudents(data)
        } catch (error) {
            console.error("Error fetching students:", error)
        }
    }

    useEffect(() => {
        let cancelled = false;
        getAllStudents()
            .then((data) => {
                if (!cancelled) setStudents(data);
            })
            .catch((error) => {
                console.error("Error fetching students:", error);
            });
        return () => {
            cancelled = true;
        };
    }, [])

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const studentData = { ...formData, age: Number(formData.age) }

            if (editId) {
                await updateStudentById(editId, studentData)
                console.log("Student updated successfully")
            } else {
                await createStudent(studentData)
                console.log("Student created successfully")
            }

            setFormData({ name: "", email: "", department: "", age: "" })
            setEditId(null)
            fetchStudents()
        } catch (error) {
            console.error("Error submitting form:", error)
        }
    }

    const handleCancel = () => {
        setFormData({ name: "", email: "", department: "", age: "" })
        setEditId(null)
    }

    const handleEdit = (s) => {
        setFormData({
            name: s.name,
            email: s.email,
            department: s.department,
            age: s.age
        })
        setEditId(s._id)
    }

    const handleDelete = async (id) => {
        try {
            await deleteStudentById(id)
            console.log("Deleted Successfully")
            fetchStudents()
        } catch (error) {
            console.error("Error in deleting:", error)
        }
    }

    return (
        <div className='w-full min-h-screen bg-slate-100 p-6 md:p-10'>

            <div className='w-full'>

                {/* Page Heading */}
                <div className='mb-8'>
                    <h1 className='text-3xl font-extrabold text-slate-900'>
                        Student Management
                    </h1>
                    <p className='text-gray-500 mt-2'>
                        Manage student records, details and information.
                    </p>
                </div>

                {/* Student Form */}
                <div className='w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8 mb-10'>

                    <h2 className='text-xl font-bold text-slate-800 mb-6'>
                        {editId ? "Update Student" : "Add New Student"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Student Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder='Enter student name'
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder='Enter email address'
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Department
                                </label>
                                <input
                                    type="text"
                                    name="department"
                                    placeholder='Enter department'
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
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
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                        </div>

                        <div className='flex flex-wrap gap-3 mt-7'>

                            <Button
                                variant="primary"
                                type="submit"
                                className='px-6 py-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md transition'
                            >
                                {editId ? "Update Student" : "Add Student"}
                            </Button>

                            {editId && (
                                <Button
                                    variant="secondary"
                                    type="button"
                                    onClick={handleCancel}
                                    className='px-6 py-5 rounded-xl'
                                >
                                    Cancel
                                </Button>
                            )}

                        </div>

                    </form>
                </div>

                {/* Students Table */}
                <div className='w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8'>

                    <div className='flex justify-between items-center mb-6'>
                        <div>
                            <h2 className='text-xl font-bold text-slate-800'>
                                Students List
                            </h2>
                            <p className='text-sm text-gray-500 mt-1'>
                                Total Students: {students.length}
                            </p>
                        </div>
                    </div>

                    <div className='overflow-x-auto'>

                        <table className='w-full text-left border-collapse'>

                            <thead>
                                <tr className='bg-slate-900 text-white'>
                                    <th className='p-4 rounded-tl-lg'>Name</th>
                                    <th className='p-4'>Email</th>
                                    <th className='p-4'>Department</th>
                                    <th className='p-4'>Age</th>
                                    <th className='p-4 text-center rounded-tr-lg'>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {students.map((s) => (
                                    <tr
                                        key={s._id}
                                        className='border-b border-gray-200 hover:bg-blue-50 transition'
                                    >
                                        <td className='p-4 font-semibold text-slate-800'>
                                            {s.name}
                                        </td>

                                        <td className='p-4 text-gray-600'>
                                            {s.email}
                                        </td>

                                        <td className='p-4 text-gray-600'>
                                            {s.department}
                                        </td>

                                        <td className='p-4 text-gray-600'>
                                            {s.age}
                                        </td>

                                        <td className='p-4'>
                                            <div className='flex justify-center gap-2'>

                                                <Button
                                                    variant="primary"
                                                    onClick={() => handleEdit(s)}
                                                    className='px-4 py-2 rounded-lg'
                                                >
                                                    Edit
                                                </Button>

                                                <Button
                                                    variant="danger"
                                                    onClick={() => handleDelete(s._id)}
                                                    className='px-4 py-2 rounded-lg'
                                                >
                                                    Delete
                                                </Button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {students.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className='p-8 text-center text-gray-500'>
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
