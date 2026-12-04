import "dotenv/config";
import { seedDatabase } from "../db/seed";

async function main() {
  try {
    await seedDatabase();
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

main();
