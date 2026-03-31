// create-user.js
require('dotenv').config();
const { prisma } = require('./src/prismaClient');
const argon2 = require('argon2');

async function createCompany(){
    try{
        const company = await prisma.company.create({
            data:{
                name: "Zata Tech",
                slug: "zata"
            }
        })
        console.log("Compañía creada:", company);
    }catch(error){
        console.log(error);
    }
}

async function createAdmin() {
    try {
        const hashedPassword = await argon2.hash("zata.2026"); // Contraseña conocida

        const user = await prisma.user.create({
            data: {
                username: "admin",
                email: "admin@test.com",
                password: hashedPassword,
                role: "ADMINISTRADOR_ZATA",
                company_id: 6 // Asegúrate de tener una compañia creada o crea una antes
            }
        });
        console.log("Usuario creado:", user);
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}
createCompany().then(() => {
    createAdmin();
});