import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create SuperAdmin user
  const superAdminPassword = await bcrypt.hash('SuperAdmin@123', 10);
  
  const superAdmin = await prisma.user.upsert({
    where: { email: 'superadmin@hospital.com' },
    update: {},
    create: {
      email: 'superadmin@hospital.com',
      phoneNumber: '+1234567890',
      password: superAdminPassword,
      role: 'SUPER_ADMIN',
      firstName: 'Super',
      lastName: 'Admin',
      isActive: true,
    },
  });

  console.log('✅ Created SuperAdmin user:', superAdmin.email);
  console.log('   Email:', superAdmin.email);
  console.log('   Password: SuperAdmin@123');
  console.log('   Role:', superAdmin.role);

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
