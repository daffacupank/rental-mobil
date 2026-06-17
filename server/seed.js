const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Create Admin and Owner
  const hashedAdminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@gmail.com' },
    update: {},
    create: {
      name: 'Admin System',
      email: 'admin@gmail.com',
      password: hashedAdminPassword,
      role: 'ADMIN',
      status: 'ACTIVE',
      isVerified: true
    },
  });
  console.log('Created Admin:', admin.email);

  const hashedOwnerPassword = await bcrypt.hash('owner123', 10);
  const owner = await prisma.user.upsert({
    where: { email: 'owner@gmail.com' },
    update: {},
    create: {
      name: 'Owner Boss',
      email: 'owner@gmail.com',
      password: hashedOwnerPassword,
      role: 'OWNER',
      status: 'ACTIVE',
      isVerified: true
    },
  });
  console.log('Created Owner:', owner.email);

  const hashedCustomerPassword = await bcrypt.hash('user123', 10);
  const customer = await prisma.user.upsert({
    where: { email: 'user@gmail.com' },
    update: {},
    create: {
      name: 'Budi Test',
      email: 'user@gmail.com',
      password: hashedCustomerPassword,
      role: 'CUSTOMER',
      status: 'ACTIVE',
      isVerified: true,
      phone: '081234567890'
    },
  });
  console.log('Created Customer:', customer.email);

  // 2. Create Cars
  const carsData = [
    {
      name: 'Toyota Avanza',
      category: 'MPV',
      type: 'Multi-Purpose Vehicle',
      passengers: 7,
      transmission: 'Manual / Matic',
      ac: true,
      priceDaily: 350000,
      images: JSON.stringify(['/assets/car-avanza.png']),
      rating: 4.8,
      bestSeller: true,
      description: 'Mobil keluarga paling populer, nyaman, dan irit BBM.',
    },
    {
      name: 'Toyota Innova Zenix',
      category: 'MPV',
      type: 'Multi-Purpose Vehicle',
      passengers: 7,
      transmission: 'Matic',
      ac: true,
      priceDaily: 550000,
      images: JSON.stringify(['/assets/car-innova.png']),
      rating: 4.9,
      bestSeller: true,
      description: 'Mobil MPV premium yang nyaman untuk keluarga dan perjalanan bisnis.',
    },
    {
      name: 'Toyota Fortuner GR Sport',
      category: 'SUV',
      type: 'Sport Utility Vehicle',
      passengers: 7,
      transmission: 'Matic',
      ac: true,
      priceDaily: 850000,
      images: JSON.stringify(['/assets/car-fortuner.png']),
      rating: 4.9,
      bestSeller: true,
      description: 'Mobil SUV tangguh untuk berbagai medan dengan kapasitas besar.',
    },
    {
      name: 'Honda Brio RS',
      category: 'City Car',
      type: 'City Car & Hatchback',
      passengers: 5,
      transmission: 'Matic',
      ac: true,
      priceDaily: 275000,
      images: JSON.stringify(['/assets/car-brio.png']),
      rating: 4.6,
      bestSeller: false,
      description: 'Mobil ringkas dan lincah untuk penggunaan di perkotaan.',
    },
  ];

  for (const car of carsData) {
    const createdCar = await prisma.car.create({ data: car });
    console.log(`Created car: ${createdCar.name}`);
  }

  // 3. Create Drivers
  const driversData = [
    { name: 'Asep Suparman', phone: '08111222333', licenseNo: 'SIM-A-001', pricePerDay: 150000 },
    { name: 'Ujang Sudrajat', phone: '08111222444', licenseNo: 'SIM-A-002', pricePerDay: 150000 },
  ];

  for (const driver of driversData) {
    await prisma.driver.create({ data: driver });
  }
  console.log('Created Drivers');

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
