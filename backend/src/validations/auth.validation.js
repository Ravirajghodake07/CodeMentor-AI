const { z } = require('zod')

const email = z.string().trim().email('Enter a valid email address').transform((value) => value.toLowerCase())
const password = z.string().min(8, 'Password must be at least 8 characters').max(72, 'Password must not exceed 72 characters')

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100, 'Name must not exceed 100 characters'),
  email,
  password,
})

const loginSchema = z.object({ email, password })

module.exports = { loginSchema, registerSchema }
