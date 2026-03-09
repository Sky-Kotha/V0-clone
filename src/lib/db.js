import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";


// const db = globalThis.prisma || new PrismaClient({
//     log: ['query', 'info', 'warn', 'error']
// });

// if(process.env.NODE_ENV === "development"){
//     globalThis.prisma = db
// }
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

export default prisma;

