import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash('@Abc123456', 10)

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@featureflags.com' },
    update: {},
    create: {
      email: 'admin@featureflags.com',
      name: 'Admin User',
      passwordHash,
      role: 'ADMIN',
      verified: true,
    },
  })
  console.log({ admin })

  // Create Languages
  const languages = [
    { code: 'en', name: 'English', isDefault: true },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'ar', name: 'Arabic' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ur', name: 'Urdu' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'it', name: 'Italian' },
    { code: 'tr', name: 'Turkish' },
    { code: 'id', name: 'Indonesian' },
    { code: 'th', name: 'Thai' },
    { code: 'vi', name: 'Vietnamese' },
    { code: 'bn', name: 'Bengali' },
    { code: 'fa', name: 'Persian' },
    { code: 'ms', name: 'Malay' },
  ]

  for (const lang of languages) {
    await prisma.language.upsert({
      where: { code: lang.code },
      update: {},
      create: lang,
    })
  }

  // Create default organization
  const org = await prisma.organization.upsert({
    where: { slug: 'default' },
    update: {},
    create: {
      name: 'Default Organization',
      slug: 'default',
      description: 'Default organization for demo',
    },
  })

  // Add admin to organization
  await prisma.organizationMember.upsert({
    where: { organizationId_userId: { organizationId: org.id, userId: admin.id } },
    update: {},
    create: {
      organizationId: org.id,
      userId: admin.id,
      role: 'ADMIN',
    },
  })

  // Create a sample project
  const project = await prisma.project.create({
    data: {
      organizationId: org.id,
      name: 'My First Project',
      description: 'A sample project to get started',
    },
  })

  // Create environments
  const devEnv = await prisma.environment.create({
    data: {
      projectId: project.id,
      name: 'Development',
      key: 'development',
    },
  })

  const stagingEnv = await prisma.environment.create({
    data: {
      projectId: project.id,
      name: 'Staging',
      key: 'staging',
    },
  })

  const prodEnv = await prisma.environment.create({
    data: {
      projectId: project.id,
      name: 'Production',
      key: 'production',
    },
  })

  // Create sample feature flag
  const flag = await prisma.featureFlag.create({
    data: {
      projectId: project.id,
      name: 'Dark Mode',
      key: 'dark_mode',
      type: 'boolean',
      description: 'Enable/disable dark mode for the application',
      enabled: true,
      createdBy: admin.id,
    },
  })

  // Create variants for each environment
  await prisma.flagVariant.create({
    data: {
      featureFlagId: flag.id,
      environmentId: devEnv.id,
      value: 'true',
      defaultVariant: true,
    },
  })

  await prisma.flagVariant.create({
    data: {
      featureFlagId: flag.id,
      environmentId: stagingEnv.id,
      value: 'true',
      defaultVariant: true,
    },
  })

  await prisma.flagVariant.create({
    data: {
      featureFlagId: flag.id,
      environmentId: prodEnv.id,
      value: 'false',
      defaultVariant: true,
    },
  })

  console.log('Seeding completed.')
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
