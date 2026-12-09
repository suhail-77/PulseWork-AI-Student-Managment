
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-56 bg-gradient-to-b from-slate-950 via-gray-900 to-slate-800 text-white py-6 px-5 flex flex-col min-h-screen shadow-xl border-r border-gray-700'>

      <p className='text-sm font-bold uppercase tracking-widest text-blue-400 mb-6 px-2'>
        Menu
      </p>

      <Link to='/' className='mt-2 px-4 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300'>
        Dashboard
      </Link>

      <Link to='/students' className='mt-2 px-4 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300'>
        Students
      </Link>

      <Link to='/about' className='mt-2 px-4 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300'>
        About
      </Link>

      <Link to='/settings' className='mt-2 px-4 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300'>
        Settings
      </Link>

      <Link to='/ai-chat' className='mt-2 px-4 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all duration-300'>
        AI Chat
      </Link>

      <Link to='/crash' className='mt-2 px-4 py-3 rounded-lg font-medium text-red-300 hover:bg-red-500 hover:text-white transition-all duration-300'>
        Crash test
      </Link>

    </div>
  )
}

export default Sidebar
