import { prisma } from './lib/prisma'

async function main() {
  const user = await prisma.user.create({
    data: {
     nom:'diallo',
     prenom:'amadou',
     email:'amadou@gmail.com',
     motPasse:'123'
    },
  })
  console.log('Created user:', user)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })