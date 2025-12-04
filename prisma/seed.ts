import { PrismaClient, AuthProvider, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create test administrator
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sport-team.com' },
    update: {},
    create: {
      email: 'admin@sport-team.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      provider: AuthProvider.LOCAL,
    },
  });

  // Create test player
  const playerPassword = await bcrypt.hash('player123', 12);
  const player = await prisma.user.upsert({
    where: { email: 'player@sport-team.com' },
    update: {},
    create: {
      email: 'player@sport-team.com',
      password: playerPassword,
      firstName: 'John',
      lastName: 'Player',
      role: UserRole.PLAYER,
      provider: AuthProvider.LOCAL,
    },
  });

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'user@sport-team.com' },
    update: {},
    create: {
      email: 'user@sport-team.com',
      password: userPassword,
      firstName: 'Jane',
      lastName: 'User',
      role: UserRole.USER,
      provider: AuthProvider.LOCAL,
    },
  });

  console.log('Created users:', { admin: admin.email, player: player.email, user: user.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
