import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../../components/common/AuthForm.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const fields = [
  { label: 'Email', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' },
]

const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const mutation = useMutation({ mutationFn: login, onSuccess: () => navigate('/', { replace: true }) })

  return <><AuthForm error={mutation.error?.response?.data?.message || mutation.error?.message} fields={fields} isPending={mutation.isPending} onSubmit={mutation.mutate} submitLabel="Sign in" subtitle="Sign in to continue improving your code." title="Welcome back" /><p className="absolute bottom-8 left-0 w-full text-center text-sm text-[#A1A1AA]">New to CodeMentor AI? <Link className="text-[#3B82F6]" to="/register">Create an account</Link></p></>
}

export default LoginPage
