

const About = () => {
  return (
    <div className='min-h-screen bg-slate-100 p-6 md:p-10'>

      <div className='max-w-5xl mx-auto'>

        {/* Page Heading */}
        <div className='mb-8'>
          <h1 className='text-3xl font-extrabold text-slate-900'>
            About Us
          </h1>

          <p className='text-gray-500 mt-2'>
            Learn more about our Student Management System.
          </p>
        </div>

        {/* Main About Card */}
        <div className='bg-white rounded-2xl shadow-lg border border-gray-200 p-8 md:p-10 mb-8'>

          <div className='flex items-center gap-4 mb-6'>

            <div className='w-14 h-14 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600 text-3xl font-bold'>
              S
            </div>

            <div>
              <h2 className='text-2xl font-bold text-slate-800'>
                Student Management System
              </h2>

              <p className='text-sm text-blue-600 font-medium mt-1'>
                Smart • Simple • Efficient
              </p>
            </div>

          </div>

          <p className='text-gray-600 leading-8 text-base'>
            This is a student management system built using the MERN stack.
            It allows you to manage students and their details through
            an easy-to-use interface.
          </p>

          <p className='text-gray-600 leading-8 mt-4'>
            The application provides features to add new students, view
            student records, update existing information and delete
            records when necessary.
          </p>

        </div>

        {/* Technology Stack */}
        <div className='bg-white rounded-2xl shadow-lg border border-gray-200 p-8'>

          <h2 className='text-xl font-bold text-slate-800 mb-6'>
            Technology Stack
          </h2>

          <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>

            <div className='p-5 rounded-xl bg-green-50 border border-green-100'>
              <h3 className='text-lg font-bold text-green-700'>
                MongoDB
              </h3>
              <p className='text-sm text-gray-600 mt-2'>
                Database used to store student information.
              </p>
            </div>

            <div className='p-5 rounded-xl bg-gray-100 border border-gray-200'>
              <h3 className='text-lg font-bold text-gray-800'>
                Express.js
              </h3>
              <p className='text-sm text-gray-600 mt-2'>
                Backend framework for handling API requests.
              </p>
            </div>

            <div className='p-5 rounded-xl bg-blue-50 border border-blue-100'>
              <h3 className='text-lg font-bold text-blue-700'>
                React.js
              </h3>
              <p className='text-sm text-gray-600 mt-2'>
                Frontend library used to build the user interface.
              </p>
            </div>

            <div className='p-5 rounded-xl bg-green-50 border border-green-100'>
              <h3 className='text-lg font-bold text-green-700'>
                Node.js
              </h3>
              <p className='text-sm text-gray-600 mt-2'>
                Runtime environment for the backend application.
              </p>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className='text-center mt-8 text-sm text-gray-500'>
          Built with the MERN Stack
        </div>

      </div>

    </div>
  )
}

export default About
