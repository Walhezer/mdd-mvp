import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const topics = [
  {
    name: "JavaScript & TypeScript",
    description:
      "Actualités ECMAScript, typage avancé, bonnes pratiques et écosystème JS/TS.",
  },
  {
    name: "React & Next.js",
    description:
      "Server Components, App Router, gestion d'état et performance front-end.",
  },
  {
    name: "Node.js & Backend",
    description:
      "Architecture serveur, API REST/RPC, sécurité et authentification.",
  },
  {
    name: "Bases de données & SQL",
    description:
      "Modélisation relationnelle, PostgreSQL, Prisma ORM et optimisation de requêtes.",
  },
  {
    name: "DevOps & Docker",
    description:
      "Conteneurisation, CI/CD, déploiement et automatisation d'environnements.",
  },
  {
    name: "Architecture & Clean Code",
    description:
      "Design patterns, tests automatisés, maintenabilité et revue de code.",
  },
];

async function main() {
  for (const topic of topics) {
    await prisma.topic.upsert({
      where: { name: topic.name },
      update: { description: topic.description },
      create: topic,
    });
  }

  console.log(`Seed terminé : ${topics.length} thèmes synchronisés.`);
}

main()
  .catch((error) => {
    console.error("Erreur lors du seed :", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });