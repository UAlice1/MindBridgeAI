#!/usr/bin/env node

/**
 * Database Setup Checker
 * Verifies that all Prisma and database setup is complete
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking YourVoice AI Database Setup...\n');

let allGood = true;

// Check 1: .env file
console.log('1️⃣  Checking .env file...');
if (fs.existsSync('.env')) {
  const envContent = fs.readFileSync('.env', 'utf8');
  if (envContent.includes('DATABASE_URL')) {
    console.log('   ✅ .env file exists with DATABASE_URL\n');
  } else {
    console.log('   ⚠️  .env file exists but DATABASE_URL is missing\n');
    allGood = false;
  }
} else {
  console.log('   ❌ .env file not found\n');
  allGood = false;
}

// Check 2: Prisma schema
console.log('2️⃣  Checking Prisma schema...');
if (fs.existsSync('prisma/schema.prisma')) {
  console.log('   ✅ prisma/schema.prisma exists\n');
} else {
  console.log('   ❌ prisma/schema.prisma not found\n');
  allGood = false;
}

// Check 3: Prisma Client
console.log('3️⃣  Checking Prisma Client...');
if (fs.existsSync('node_modules/@prisma/client')) {
  console.log('   ✅ @prisma/client installed\n');
} else {
  console.log('   ❌ @prisma/client not found - run: npm run db:generate\n');
  allGood = false;
}

// Check 4: Prisma CLI
console.log('4️⃣  Checking Prisma CLI...');
if (fs.existsSync('node_modules/prisma')) {
  console.log('   ✅ prisma CLI installed\n');
} else {
  console.log('   ❌ prisma CLI not found - run: npm install\n');
  allGood = false;
}

// Check 5: Database service
console.log('5️⃣  Checking database service...');
if (fs.existsSync('src/service/database.ts')) {
  console.log('   ✅ src/service/database.ts exists\n');
} else {
  console.log('   ❌ src/service/database.ts not found\n');
  allGood = false;
}

// Check 6: Prisma lib
console.log('6️⃣  Checking Prisma library...');
if (fs.existsSync('src/lib/prisma.ts')) {
  console.log('   ✅ src/lib/prisma.ts exists\n');
} else {
  console.log('   ❌ src/lib/prisma.ts not found\n');
  allGood = false;
}

// Summary
console.log('\n' + '='.repeat(50));
if (allGood) {
  console.log('✅ All checks passed! Database setup is complete.\n');
  console.log('Next steps:');
  console.log('  1. Run: npm run db:push (to create tables)');
  console.log('  2. Run: npm run db:studio (to view database)');
  console.log('  3. Run: npm run dev (to start app)\n');
} else {
  console.log('⚠️  Some issues found. See messages above.\n');
  console.log('Quick fixes:');
  console.log('  • Missing npm packages: npm install');
  console.log('  • Missing Prisma Client: npm run db:generate');
  console.log('  • Missing .env: Copy .env.example to .env\n');
}
console.log('='.repeat(50) + '\n');

console.log('📚 For detailed help, read: NEXT_STEPS.md\n');
