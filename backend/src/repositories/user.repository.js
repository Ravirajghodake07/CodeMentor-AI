const prisma = require('../config/prisma')

const publicUserSelect = {
  id: true,
  name: true,
  email: true,
  createdAt: true,
}

const findByEmail = (email) => prisma.user.findUnique({ where: { email } })

const findPublicById = (id) => prisma.user.findUnique({
  where: { id },
  select: publicUserSelect,
})

const create = (userData) => prisma.user.create({
  data: userData,
  select: publicUserSelect,
})

module.exports = { create, findByEmail, findPublicById }
