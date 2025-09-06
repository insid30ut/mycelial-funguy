import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../lib/auth';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@mycelialfunguy.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'secure-password-123';

  const existingUser = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  let user;
  if (!existingUser) {
    const hashedPassword = await hashPassword(adminPassword);
    user = await prisma.user.create({
      data: {
        email: adminEmail,
        passwordHash: hashedPassword,
        name: 'FunGuy Admin',
        role: 'admin',
      },
    });
    console.log(`✅ Created admin user: ${adminEmail}`);
  } else {
    user = existingUser;
    console.log(`ℹ️  Admin user already exists: ${adminEmail}`);
  }

  // Create sample blog tags
  const tags = ['substrate', 'oyster mushrooms', 'cultivation', 'beginner', 'intermediate', 'coffee grounds', 'sustainability', 'shiitake', 'traditional methods', 'long-term'];
  
  for (const tagName of tags) {
    await prisma.blogTag.upsert({
      where: { name: tagName },
      update: {},
      create: { name: tagName },
    });
  }
  console.log('✅ Created blog tags');

  // Migrate existing blog posts from markdown
  const blogPosts = [
    {
      slug: 'coffee-grounds-substrate-experiment',
      title: 'The Coffee Grounds Experiment: Turning Waste into Mushroom Magic',
      excerpt: 'Discovering how spent coffee grounds can become the perfect growing medium for oyster mushrooms, plus tips for sourcing and preparing this free substrate.',
      content: `# The Coffee Grounds Experiment: Turning Waste into Mushroom Magic

One person's waste is a mushroom cultivator's treasure! After months of purchasing expensive growing substrates, I discovered the incredible potential of spent coffee grounds – and the results have been absolutely mind-blowing.

## Why Coffee Grounds Work

Coffee grounds provide an excellent nitrogen source and have the perfect texture for mushroom cultivation. The brewing process also provides a level of pasteurization, reducing the initial microbial load. Plus, they're free and abundant!

## Sourcing Your Grounds

Local coffee shops are goldmines for substrate material. I've built relationships with three cafés in my area who save their grounds for me. The key is consistency – visit the same shops regularly and always bring clean containers.

**Pro tip**: Avoid flavored coffee grounds as the artificial additives can inhibit mushroom growth.

## Preparation Process

The coffee grounds need proper preparation before inoculation:

1. **Fresh Collection**: Use grounds within 24-48 hours of brewing
2. **pH Testing**: Coffee grounds are typically acidic (pH 4.5-5.5) which oyster mushrooms love
3. **Moisture Content**: Aim for 65-75% moisture – the grounds should feel like a wrung-out sponge
4. **Supplementation**: I add 10% wheat bran for extra nutrition

## My Results

After six weeks of experimentation, my coffee ground substrates consistently outperformed commercial mixes:

- **30% faster colonization** compared to straw-based substrates
- **Higher yield per pound** of substrate material
- **Better mushroom texture** and flavor profile
- **Zero contamination** in properly prepared batches

## The Sustainability Factor

Using coffee grounds aligns perfectly with the sustainable ethos of mushroom cultivation. We're taking waste that would otherwise go to landfills and transforming it into nutritious food. It's a beautiful example of circular agriculture.

## Future Experiments

I'm now exploring mixing coffee grounds with other organic wastes like banana peels and cardboard. The possibilities seem endless, and each experiment teaches me something new about the incredible world of mycology.

*What waste materials have you experimented with in your mushroom cultivation? Share your sustainable growing tips!*`,
      featuredImage: '/images/blog/mycelium-jar.png',
      status: 'published',
      publishedAt: new Date('2024-06-10'),
      tags: ['substrate', 'coffee grounds', 'sustainability', 'oyster mushrooms'],
    },
    {
      slug: 'my-first-mushroom-harvest',
      title: 'My First Mushroom Harvest: A Journey into Oyster Mushroom Cultivation',
      excerpt: 'After months of preparation and anticipation, I finally harvested my first batch of oyster mushrooms. Here\'s what I learned from this magical experience.',
      content: `# My First Mushroom Harvest: A Journey into Oyster Mushroom Cultivation

There's something truly magical about watching mushrooms emerge from what seems like nothing more than coffee grounds and straw. After weeks of careful tending, monitoring humidity, and anxiously checking my fruiting chamber every morning, the moment finally arrived – my first mushroom harvest!

## The Setup

I started with a simple oyster mushroom kit, but quickly graduated to creating my own substrate using spent coffee grounds from local cafés. The process was both art and science, requiring precision in sterilization while maintaining the organic, intuitive connection to the growing process.

## The Breakthrough Moment

Day 14 was when everything changed. Tiny pinheads began forming along the substrate surface, like miniature alien cities emerging from another world. The excitement was overwhelming – I found myself checking the chamber every few hours, watching as these tiny pins developed into recognizable mushroom shapes.

## Lessons Learned

**Temperature Control is Everything**: I learned the hard way that even small temperature fluctuations can dramatically impact development. My homemade fruiting chamber needed constant adjustments.

**Patience Pays Off**: The urge to harvest early was strong, but waiting for full maturation resulted in much better flavor and texture.

**Contamination Awareness**: Spotting early signs of mold and bacterial contamination became second nature, though I did lose one batch to trichoderma (green mold).

## The Harvest

When harvest day finally arrived, I used a sharp knife to cut the clusters at the base, leaving the substrate intact for potential second flushes. The mushrooms were beautiful – pearly white caps with a subtle earthy aroma that filled the entire room.

## What's Next?

This success has sparked an obsession! I'm already experimenting with shiitake cultivation and planning to try lion's mane next. The world of mycology is vast and endlessly fascinating.

*Have you tried growing oyster mushrooms? Share your experiences in the comments – I'd love to hear about your successes and challenges!*`,
      featuredImage: '/images/blog/mushroom-cultivation-setup.jpg',
      status: 'published',
      publishedAt: new Date('2024-06-15'),
      tags: ['oyster mushrooms', 'beginner', 'cultivation'],
    },
  ];

  for (const postData of blogPosts) {
    const { tags: postTags, ...post } = postData;
    
    const existingPost = await prisma.blogPost.findUnique({
      where: { slug: post.slug },
    });

    if (!existingPost) {
      const createdPost = await prisma.blogPost.create({
        data: {
          ...post,
          userId: user.id,
        },
      });

      // Add tags
      for (const tagName of postTags) {
        const tag = await prisma.blogTag.findUnique({
          where: { name: tagName },
        });
        if (tag) {
          await prisma.blogPostTag.create({
            data: {
              blogPostId: createdPost.id,
              blogTagId: tag.id,
            },
          });
        }
      }
      console.log(`✅ Created blog post: ${post.title}`);
    }
  }

  // Create sample teks
  const teks = [
    {
      slug: 'agar-plate-preparation',
      title: 'Agar Plate Preparation and Storage',
      description: 'Learn to prepare nutrient-rich agar plates for mushroom tissue culture, spore germination, and contamination testing.',
      difficulty: 'Beginner',
      time: '2-3 hours',
      content: `# Agar Plate Preparation and Storage

Agar plates are the foundation of advanced mushroom cultivation, allowing for tissue culture, spore isolation, and contamination detection. This technique will teach you to prepare professional-quality plates using basic equipment.

## What You'll Need

### Base Ingredients
- **Agar powder**: 20g (2% concentration)
- **Malt extract**: 20g OR potato dextrose: 24g
- **Distilled water**: 1000ml (1 liter)

### Equipment
- **Petri dishes**: 50-100 plastic disposable dishes
- **Pressure cooker**: For sterilization
- **Measuring tools**: Digital scale, graduated cylinder
- **Mixing**: Large glass beaker or flask
- **Sterile workspace**: Still air box or flow hood

[Content continues with detailed instructions...]`,
      status: 'published',
      publishedAt: new Date('2024-05-20'),
      materials: ['Agar powder', 'Malt extract or potato dextrose', 'Petri dishes', 'Pressure cooker', 'Still air box or flow hood', 'Parafilm or plastic wrap'],
    },
    {
      slug: 'shoebox-fruiting-chamber',
      title: 'Shoebox Fruiting Chamber Setup',
      description: 'Build an effective and affordable fruiting chamber using a clear storage container to create optimal conditions for mushroom development.',
      difficulty: 'Beginner',
      time: '1-2 hours',
      content: `# Shoebox Fruiting Chamber Setup

The shoebox fruiting chamber is the perfect entry point into controlled mushroom cultivation. This simple but effective setup creates the high humidity and fresh air exchange necessary for mushroom development.

[Content continues with detailed instructions...]`,
      status: 'published',
      publishedAt: new Date('2024-05-25'),
      materials: ['Clear storage container', 'Perlite', 'Spray bottle', 'Drill with bits', 'Aluminum foil', 'Hygrometer', 'Timer'],
    },
  ];

  for (const tekData of teks) {
    const { materials, ...tek } = tekData;
    
    const existingTek = await prisma.tek.findUnique({
      where: { slug: tek.slug },
    });

    if (!existingTek) {
      const createdTek = await prisma.tek.create({
        data: {
          ...tek,
          userId: user.id,
        },
      });

      // Add materials
      for (let i = 0; i < materials.length; i++) {
        await prisma.tekMaterial.create({
          data: {
            tekId: createdTek.id,
            name: materials[i],
            sortOrder: i,
          },
        });
      }
      console.log(`✅ Created tek: ${tek.title}`);
    }
  }

  console.log('🎉 Database seed completed successfully!');
  console.log(`📧 Admin login: ${adminEmail}`);
  console.log(`🔑 Admin password: ${adminPassword}`);
  console.log('🌐 Access admin panel at: http://localhost:3000/admin/login');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });