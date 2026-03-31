const {prisma} = require('../prismaClient');
const requireSuperAdmin = async (req,res,next) =>{
    try{
        if(!req.user || !req.user.id){
            return res.status(401).json({message:"Sesión no válida o expirada"});
        }
        const user = await prisma.user.findUnique({
            where: {id_user : req.user.id},
            select: {role: true}
        });
        if(!user){
            return res.status(401).json({message: "Usuario no encontrado"})
        }
        if(user.role !== process.env.SUPER_ADMIN_ROLE_ID){
            return res.status(403).json({message: "Acceso denegado: se requieren permisos de administrador"});
        }
        next();
    }catch(error){
        console.error("Error en requireSuperAdmin middleware:", error);
        res.status(500).json({message: "Error verificando permisos"});
    }
}
    
module.exports = { requireSuperAdmin };