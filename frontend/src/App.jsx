import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/common/ProtectedRoute.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'

const SetupPage = () => <main className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-6 text-[#F4F4F5]"><section className="w-full max-w-xl rounded-xl border border-[#27272A] bg-[#18181B] p-8"><p className="text-sm font-medium text-[#3B82F6]">CodeMentor AI</p><h1 className="mt-3 text-3xl font-semibold">Authentication is ready</h1><p className="mt-3 text-[#A1A1AA]">Protected application features will be added in later phases.</p></section></main>

function App() {
  return <Routes><Route element={<ProtectedRoute />}><Route path="/" element={<SetupPage />} /></Route><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>
}

export default App
