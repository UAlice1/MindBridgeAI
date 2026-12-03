import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...\n');

  // Clear existing data (optional - comment out if you want to keep existing data)
  console.log('🧹 Cleaning existing data...');
  await prisma.sessionLog.deleteMany();
  await prisma.referral.deleteMany();
  await prisma.report.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.professional.deleteMany();
  await prisma.user.deleteMany();
  console.log('✓ Existing data cleaned\n');

  // Create test users
  console.log('👤 Creating test users...');
  const user1 = await prisma.user.create({
    data: {
      anonymousHash: 'YV-TEST001'
    }
  });

  const user2 = await prisma.user.create({
    data: {
      anonymousHash: 'YV-TEST002'
    }
  });

  const user3 = await prisma.user.create({
    data: {
      anonymousHash: 'YV-DEMO123'
    }
  });
  console.log(`✓ Created ${3} test users\n`);

  // Create professionals
  console.log('👨‍⚕️ Creating professional accounts...');
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const counselor = await prisma.professional.create({
    data: {
      email: 'counselor@mentalhealth.rw',
      passwordHash,
      name: 'Dr. Jane Uwase',
      role: 'COUNSELOR',
      organization: 'Mental Health Rwanda',
      phone: '+250788123456'
    }
  });

  const socialWorker = await prisma.professional.create({
    data: {
      email: 'worker@socialcare.rw',
      passwordHash,
      name: 'John Mukasa',
      role: 'SOCIAL_WORKER',
      organization: 'Rwanda Social Care',
      phone: '+250788654321'
    }
  });

  const psychologist = await prisma.professional.create({
    data: {
      email: 'psychologist@health.rw',
      passwordHash,
      name: 'Dr. Sarah Ingabire',
      role: 'PSYCHOLOGIST',
      organization: 'Kigali Health Center',
      phone: '+250788111222'
    }
  });

  const admin = await prisma.professional.create({
    data: {
      email: 'admin@yourvoice.rw',
      passwordHash,
      name: 'Admin User',
      role: 'ADMIN',
      organization: 'YourVoice Platform',
      phone: '+250788999888'
    }
  });
  console.log(`✓ Created ${4} professional accounts\n`);

  // Create conversations
  console.log('💬 Creating test conversations...');
  const conv1 = await prisma.conversation.create({
    data: {
      userId: user1.id,
      mode: 'TEXT',
      language: 'EN',
      messageCount: 4
    }
  });

  // Add messages to conversation
  await prisma.message.createMany({
    data: [
      {
        conversationId: conv1.id,
        role: 'USER',
        content: "Hi, I've been feeling really anxious lately",
        emotion: 'anxious',
        language: 'EN'
      },
      {
        conversationId: conv1.id,
        role: 'AI',
        content: "I'm here to listen. Can you tell me more about what's making you feel anxious?",
        language: 'EN'
      },
      {
        conversationId: conv1.id,
        role: 'USER',
        content: "It's work stress and I can't sleep properly",
        emotion: 'stressed',
        language: 'EN'
      },
      {
        conversationId: conv1.id,
        role: 'AI',
        content: "Sleep problems and work stress are common. Let's talk about some coping strategies...",
        language: 'EN'
      }
    ]
  });

  const conv2 = await prisma.conversation.create({
    data: {
      userId: user2.id,
      mode: 'TEXT',
      language: 'RW',
      messageCount: 2
    }
  });
  console.log(`✓ Created ${2} conversations with messages\n`);

  // Create reports
  console.log('📋 Creating test reports...');
  const report1 = await prisma.report.create({
    data: {
      reportId: 'RPT-TEST001',
      userId: user1.id,
      caseType: 'MENTAL_HEALTH',
      riskLevel: 'MEDIUM',
      description: 'Experiencing depression and anxiety. Need professional help.',
      isAnonymous: false,
      contactName: 'Jane Doe',
      contactPhone: '+250788123456',
      contactEmail: 'jane@example.com',
      province: 'Kigali',
      district: 'Gasabo',
      status: 'IN_PROGRESS',
      assignedTo: counselor.id,
      assignedAt: new Date(),
      professionalNotes: 'Initial assessment completed. Scheduled for counseling sessions.'
    }
  });

  const report2 = await prisma.report.create({
    data: {
      reportId: 'RPT-TEST002',
      userId: user2.id,
      caseType: 'CRISIS',
      riskLevel: 'HIGH',
      description: 'Experiencing severe emotional distress. Need immediate support.',
      isAnonymous: true,
      province: 'Southern Province',
      district: 'Huye',
      status: 'PENDING'
    }
  });

  const report3 = await prisma.report.create({
    data: {
      reportId: 'RPT-TEST003',
      caseType: 'GBV',
      riskLevel: 'URGENT',
      description: 'Domestic violence situation requiring immediate intervention.',
      isAnonymous: true,
      province: 'Eastern Province',
      district: 'Rwamagana',
      status: 'IN_PROGRESS',
      assignedTo: socialWorker.id,
      assignedAt: new Date()
    }
  });

  const report4 = await prisma.report.create({
    data: {
      reportId: 'RPT-TEST004',
      caseType: 'ABUSE',
      riskLevel: 'HIGH',
      description: 'Child abuse case that needs attention from authorities.',
      isAnonymous: false,
      contactName: 'Anonymous Reporter',
      contactPhone: '+250788999999',
      province: 'Western Province',
      district: 'Rubavu',
      status: 'RESOLVED',
      assignedTo: socialWorker.id,
      assignedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      resolvedAt: new Date(),
      professionalNotes: 'Case resolved. Child placed in safe environment. Follow-up scheduled.'
    }
  });
  console.log(`✓ Created ${4} test reports\n`);

  // Create referrals
  console.log('🏥 Creating referrals...');
  await prisma.referral.createMany({
    data: [
      {
        reportId: report1.id,
        ngoId: 'mhr-001',
        ngoName: 'Mental Health Rwanda',
        status: 'CONTACTED',
        respondedAt: new Date(),
        notes: 'Patient referred for ongoing counseling support'
      },
      {
        reportId: report3.id,
        ngoId: 'haguruka-001',
        ngoName: 'Haguruka',
        status: 'ACCEPTED',
        respondedAt: new Date(),
        notes: 'GBV case accepted. Legal support being provided'
      }
    ]
  });
  console.log(`✓ Created ${2} referrals\n`);

  // Create session logs
  console.log('📊 Creating session logs...');
  await prisma.sessionLog.createMany({
    data: [
      {
        userId: user1.id,
        sessionType: 'CHAT',
        mode: 'TEXT',
        language: 'EN',
        duration: 1800,
        crisisDetected: false,
        emotionTags: JSON.stringify(['anxious', 'stressed', 'worried']),
        startedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        endedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 1800000)
      },
      {
        userId: user2.id,
        sessionType: 'CHAT',
        mode: 'TEXT',
        language: 'RW',
        duration: 2400,
        crisisDetected: true,
        emotionTags: JSON.stringify(['depressed', 'hopeless', 'suicidal']),
        startedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        endedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 2400000)
      },
      {
        userId: user3.id,
        sessionType: 'REPORT_SUBMISSION',
        mode: 'TEXT',
        language: 'EN',
        duration: 600,
        crisisDetected: false,
        emotionTags: JSON.stringify(['concerned', 'worried']),
        startedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
        endedAt: new Date(Date.now() - 3 * 60 * 60 * 1000 + 600000)
      },
      {
        sessionType: 'DASHBOARD_ACCESS',
        language: 'EN',
        duration: 1200,
        crisisDetected: false,
        emotionTags: JSON.stringify([]),
        startedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        endedAt: new Date(Date.now() - 1 * 60 * 60 * 1000 + 1200000)
      }
    ]
  });
  console.log(`✓ Created ${4} session logs\n`);

  console.log('✅ Database seeding completed!\n');
  console.log('='.repeat(50));
  console.log('📊 Summary:');
  console.log('='.repeat(50));
  console.log(`👤 Users: 3`);
  console.log(`👨‍⚕️ Professionals: 4`);
  console.log(`💬 Conversations: 2`);
  console.log(`📋 Reports: 4`);
  console.log(`🏥 Referrals: 2`);
  console.log(`📊 Session Logs: 4`);
  console.log('='.repeat(50));
  console.log('\n🔑 Test Login Credentials:');
  console.log('='.repeat(50));
  console.log('Email: counselor@mentalhealth.rw');
  console.log('Email: worker@socialcare.rw');
  console.log('Email: psychologist@health.rw');
  console.log('Email: admin@yourvoice.rw');
  console.log('Password (all): Password123!');
  console.log('='.repeat(50));
  console.log('\n🧪 Test User Hashes:');
  console.log('='.repeat(50));
  console.log('YV-TEST001');
  console.log('YV-TEST002');
  console.log('YV-DEMO123');
  console.log('='.repeat(50));
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
