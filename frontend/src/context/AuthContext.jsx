import { createContext, useContext, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import apiClient from '../lib/apiClient.js'
import { queryClient } from '../lib/queryClient.js'

const AuthContext = createContext(null)

const getProfile = async () => {
  const { data } = await apiClient.get('/auth/profile')
  return data.data
}

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('authToken'))
  const profileQuery = useQuery({ enabled: Boolean(token), queryKey: ['auth', 'profile', token], queryFn: getProfile, retry: false })
  const user = token ? profileQuery.data : null

  const setSession = ({ token: nextToken, user: nextUser }) => {
    localStorage.setItem('authToken', nextToken)
    queryClient.setQueryData(['auth', 'profile', nextToken], nextUser)
    setToken(nextToken)
  }

  const register = async (credentials) => {
    const { data } = await apiClient.post('/auth/register', credentials)
    setSession(data.data)
  }

  const login = async (credentials) => {
    const { data } = await apiClient.post('/auth/login', credentials)
    setSession(data.data)
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    queryClient.removeQueries({ queryKey: ['auth'] })
    setToken(null)
  }

  const value = { isAuthenticated: Boolean(user), isLoading: Boolean(token) && profileQuery.isPending, login, logout, register, user }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) throw new Error('useAuth must be used within an AuthProvider')

  return context
}
