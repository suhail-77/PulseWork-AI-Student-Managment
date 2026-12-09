
import { useEffect, useState } from 'react'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

import DashBoard from './pages/DashBoard'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Help from './components/Help'

import Login from './pages/Login'
import Register from './pages/Register'
import Crash from './pages/Crash'
import AiChat from './pages/AiChat'

import { Route, Routes, Navigate } from 'react-router-dom'
import { getProfile } from './services/StudentApi'

const App = () => {

    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [loading, setLoading] = useState(true)

    // Check existing login session
    useEffect(() => {

        const checkLogin = async () => {

            try {
                await getProfile()
                setIsLoggedIn(true)

            } catch {
                setIsLoggedIn(false)

            } finally {
                setLoading(false)
            }
        }

        checkLogin()

    }, [])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Checking login...
            </div>
        )
    }

    return (

        <div>

            {isLoggedIn && <Navbar onLogout={() => setIsLoggedIn(false)} />}

            <div className="flex">

                {isLoggedIn && <Sidebar />}

                <div className="flex-1">

                    <Routes>

                        {/* Login */}
                        <Route
                            path="/login"
                            element={
                                isLoggedIn
                                    ? <Navigate to="/" replace />
                                    : <Login onLogin={() => setIsLoggedIn(true)} />
                            }
                        />

                        {/* Register */}
                        <Route
                            path="/register"
                            element={
                                isLoggedIn
                                    ? <Navigate to="/" replace />
                                    : <Register />
                            }
                        />

                        {/* Dashboard */}
                        <Route
                            path="/"
                            element={
                                isLoggedIn
                                    ? <DashBoard />
                                    : <Navigate to="/login" replace />
                            }
                        />

                        {/* Protected pages */}
                        <Route
                            path="/about"
                            element={isLoggedIn ? <About /> : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/students"
                            element={isLoggedIn ? <Students /> : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/settings"
                            element={isLoggedIn ? <Settings /> : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/help"
                            element={isLoggedIn ? <Help /> : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/crash"
                            element={isLoggedIn ? <Crash /> : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="/ai-chat"
                            element={isLoggedIn ? <AiChat /> : <Navigate to="/login" replace />}
                        />

                        <Route
                            path="*"
                            element={
                                <Navigate
                                    to={isLoggedIn ? "/" : "/login"}
                                    replace
                                />
                            }
                        />

                    </Routes>

                </div>

            </div>

            {isLoggedIn && <Footer />}

        </div>
    )
}

export default App
