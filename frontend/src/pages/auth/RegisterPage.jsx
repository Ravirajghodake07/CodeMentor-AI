import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../../components/common/AuthForm.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

const fields = [
  { label: 'Name', name: 'name', type: 'text' },
  { label: 'Email', name: 'email', type: 'email' },
  { label: 'Password', name: 'password', type: 'password' },
]

const RegisterPage = () => {
  const navigate = useNavigate()
  const { register } = useAuth()
  const mutation = useMutation({ mutationFn: register, onSuccess: () => navigate('/', { replace: true }) })

  return <><AuthForm error={mutation.error?.response?.data?.message || mutation.error?.message} fields={fields} isPending={mutation.isPending} onSubmit={mutation.mutate} submitLabel="Create account" subtitle="Create an account to start receiving structured code reviews." title="Create your account" /><p className="absolute bottom-8 left-0 w-full text-center text-sm text-[#A1A1AA]">Already have an account? <Link className="text-[#3B82F6]" to="/login">Sign in</Link></p></>
}

export default RegisterPage
