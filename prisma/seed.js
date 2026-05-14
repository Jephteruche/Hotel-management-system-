require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // === ADMIN USERS ===
  const adminData = [
    { staffId: 'admin1', name: 'John Anderson', email: 'john.admin@luxe.com', password: 'Admin@123' },
    { staffId: 'admin2', name: 'Sarah Mitchell', email: 'sarah.admin@luxe.com', password: 'Admin@456' },
    { staffId: 'admin3', name: 'David Carter', email: 'david.admin@luxe.com', password: 'Admin@789' },
  ];

  for (const admin of adminData) {
    const hash = await bcrypt.hash(admin.password, 10);
    await prisma.user.upsert({
      where: { email: admin.email },
      update: { staffId: admin.staffId, name: admin.name, role: 'ADMIN' },
      create: { email: admin.email, name: admin.name, password: hash, role: 'ADMIN', staffId: admin.staffId },
    });
  }
  console.log('✅ Admin users seeded');

  // === GUEST USERS ===
  const guestData = [
    { name: 'Michael Chen', email: 'michael@guest.com', password: 'guest123' },
    { name: 'Emma Wilson', email: 'emma@guest.com', password: 'guest123' },
    { name: 'James Brown', email: 'james@guest.com', password: 'guest123' },
  ];

  for (const guest of guestData) {
    const hash = await bcrypt.hash(guest.password, 10);
    await prisma.user.upsert({
      where: { email: guest.email },
      update: {},
      create: { email: guest.email, name: guest.name, password: hash, role: 'GUEST' },
    });
  }
  console.log('✅ Guest users seeded');

  // === ROOMS ===
  const rooms = [
    { number: '101', type: 'CLASSIC', price: 89,  floor: 1, capacity: 1, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC"]' },
    { number: '102', type: 'CLASSIC', price: 89,  floor: 1, capacity: 2, status: 'OCCUPIED',     amenities: '["WiFi","TV","AC"]' },
    { number: '103', type: 'CLASSIC', price: 89,  floor: 1, capacity: 2, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC"]' },
    { number: '104', type: 'CLASSIC', price: 89,  floor: 1, capacity: 1, status: 'CLEANING',     amenities: '["WiFi","TV","AC"]' },
    { number: '201', type: 'DELUXE',  price: 149, floor: 2, capacity: 2, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC","Mini Bar","Balcony"]' },
    { number: '202', type: 'DELUXE',  price: 149, floor: 2, capacity: 2, status: 'OCCUPIED',     amenities: '["WiFi","TV","AC","Mini Bar","Balcony"]' },
    { number: '203', type: 'DELUXE',  price: 149, floor: 2, capacity: 3, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC","Mini Bar","Balcony"]' },
    { number: '204', type: 'DELUXE',  price: 149, floor: 2, capacity: 2, status: 'MAINTENANCE',  amenities: '["WiFi","TV","AC","Mini Bar","Balcony"]' },
    { number: '301', type: 'PREMIUM', price: 299, floor: 3, capacity: 4, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC","Mini Bar","Balcony","Jacuzzi","Butler Service"]' },
    { number: '302', type: 'PREMIUM', price: 299, floor: 3, capacity: 2, status: 'OCCUPIED',     amenities: '["WiFi","TV","AC","Mini Bar","Balcony","Jacuzzi","Butler Service"]' },
    { number: '303', type: 'PREMIUM', price: 299, floor: 3, capacity: 4, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC","Mini Bar","Balcony","Jacuzzi","Butler Service"]' },
    { number: '304', type: 'PREMIUM', price: 299, floor: 3, capacity: 2, status: 'AVAILABLE',    amenities: '["WiFi","TV","AC","Mini Bar","Balcony","Jacuzzi","Butler Service"]' },
  ];

  for (const room of rooms) {
    await prisma.room.upsert({ where: { number: room.number }, update: {}, create: room });
  }
  console.log('✅ Rooms seeded (4 Classic, 4 Deluxe, 4 Premium)');

  // === STAFF ===
  const staffMembers = [
    { name: 'Alice Brown',   role: 'Receptionist', phone: '+1-555-0101', shift: 'MORNING', email: 'alice@luxe.com' },
    { name: 'Bob Green',     role: 'Cleaner',       phone: '+1-555-0102', shift: 'MORNING', email: 'bob@luxe.com' },
    { name: 'Carol White',   role: 'Cleaner',       phone: '+1-555-0103', shift: 'EVENING', email: 'carol@luxe.com' },
    { name: 'Daniel Lee',    role: 'Receptionist', phone: '+1-555-0104', shift: 'EVENING', email: 'daniel@luxe.com' },
    { name: 'Eve Martinez',  role: 'Manager',       phone: '+1-555-0105', shift: 'MORNING', email: 'eve@luxe.com' },
  ];

  for (const s of staffMembers) {
    const exists = await prisma.staff.findFirst({ where: { email: s.email } });
    if (!exists) await prisma.staff.create({ data: s });
  }
  console.log('✅ Staff seeded');

  // === INVENTORY ===
  const inventoryItems = [
    { name: 'Bath Towels',       quantity: 200, unit: 'pcs',   category: 'Linens',           minStock: 50 },
    { name: 'Shampoo Bottles',   quantity: 150, unit: 'pcs',   category: 'Toiletries',       minStock: 30 },
    { name: 'Soap Bars',         quantity: 180, unit: 'pcs',   category: 'Toiletries',       minStock: 40 },
    { name: 'Bottled Water',     quantity: 300, unit: 'pcs',   category: 'Food & Beverage',  minStock: 100 },
    { name: 'Coffee Sachets',    quantity: 250, unit: 'pcs',   category: 'Food & Beverage',  minStock: 80 },
    { name: 'Cleaning Solution', quantity: 45,  unit: 'liters',category: 'Cleaning',         minStock: 20 },
    { name: 'Toilet Paper',      quantity: 500, unit: 'rolls', category: 'Toiletries',       minStock: 100 },
    { name: 'Bed Sheets',        quantity: 120, unit: 'sets',  category: 'Linens',           minStock: 30 },
  ];

  for (const item of inventoryItems) {
    const exists = await prisma.inventory.findFirst({ where: { name: item.name } });
    if (!exists) await prisma.inventory.create({ data: item });
  }
  console.log('✅ Inventory seeded');

  console.log('\n🏨 Seeding complete!\n');
  console.log('📋 Admin Credentials:');
  adminData.forEach(a => console.log(`  Staff ID: ${a.staffId} | Name: ${a.name} | Password: ${a.password}`));
  console.log('\n👤 Guest Credentials:');
  guestData.forEach(g => console.log(`  Email: ${g.email} | Password: ${g.password}`));
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
