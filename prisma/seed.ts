import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();

async function main() {
  const categories = [
    ["Smart Gadgets & Electronics","smart-gadgets"],
    ["Car & Mobile Accessories","mobile-accessories"],
    ["CCTV Cameras","cctv-cameras"],
    ["Lamps, Lights & Solar","lights-solar"],
    ["Kitchen & Home","kitchen-home"],
    ["Kids Products & Games","kids-games"],
    ["Bottles & Tumblers","bottles-tumblers"],
    ["Household & Home Décor","home-decor"]
  ];
  for (const [name,slug] of categories) {
    await prisma.category.upsert({ where:{slug}, update:{}, create:{name,slug} });
  }
  const cat = await prisma.category.findUniqueOrThrow({where:{slug:"smart-gadgets"}});
  await prisma.product.upsert({
    where:{sku:"GH-0001"}, update:{},
    create:{name:"Wireless Bluetooth Speaker",slug:"wireless-bluetooth-speaker",sku:"GH-0001",mrp:1499,price:899,stock:24,categoryId:cat.id,trending:true}
  });
  const hash = await bcrypt.hash("ChangeMe123!", 12);
  await prisma.admin.upsert({
    where:{email:"admin@gadgethub.local"}, update:{},
    create:{name:"GadgetHub Admin",email:"admin@gadgethub.local",passwordHash:hash}
  });
  console.log("Seed complete. Development admin: admin@gadgethub.local / ChangeMe123! — change before production.");
}
main().finally(()=>prisma.$disconnect());
