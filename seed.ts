import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@meditech.com';
  const password = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      password,
      role: 'ADMIN'
    },
    create: {
      name: 'System Admin',
      email,
      password,
      role: 'ADMIN'
    }
  });

  console.log('Admin user ready:', admin.email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
