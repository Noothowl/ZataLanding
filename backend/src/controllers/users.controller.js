const { parse } = require('path');
const { prisma } = require('../prismaClient');
const argon2 = require('argon2');
const { get } = require('http');
const { type } = require('os');

//------------------------------------------------------------Funcion para obtener todos los usuarios activos-------------------------------------------------------\\
const getAllActiveUsersHandler = async (req, res) =>{
    try{
        const users = await prisma.user.findMany({
                where: {deletedAt: null},
                select: {id_user: true,
                    username: true,
                    email: true,}
        })
        res.json({users: users});
    }catch(error){
        res.status(500).json({message: "Error al obtener los usuarios"});
    }
}

//------------------------------------------------------------Funcion para obtener todos los usuarios eliminados--------------------------------------------\\
const getAllDeletedUsersHandler = async (req, res) =>{
    try{
        const users = await prisma.user.findMany({
                where: {deletedAt: {not: null}},
                select: {id_user: true,
                    username: true,
                    email: true,}
        })
        res.json({users: users});
    }catch(error){
        res.status(500).json({message: "Error al obtener los usuarios eliminados"});
    }
}

//------------------------------------------------------------Funcion para obtener todos los usuarios--------------------------------------------------------\\
const getAllUsersHandler = async (req, res) =>{  
    try{
        const users = await prisma.user.findMany({
            select: {id_user: true,
                username: true,
                email: true,

            }
        });
        res.json({users: users});
    }catch(error){
        res.status(500).json({message: "Error al obtener los usuarios"});
    }
}
//------------------------------------------------------------Funcion para obtener mis datos------------------------------------------------------------\\
//Esta funcion maneja la obtencion de la informacion del usuario que hace la solicitud.
//Importante: esta funcion se basa en el middleware de deserializacion para obtener la informacion del usuario desde el token, por lo que no requiere ninguna entrada adicional en la solicitud.
//Ademas, debe ir luego del requireAuth, para asegurar que el usuario este autenticado antes de intentar obtener su informacion.
//Salida: JSON con la informacion del usuario si la operacion es exitosa, o un mensaje de error si no lo es.
const getMyDataHandler = async (req, res) =>{
    if (req.user){
        const currentUser = req.user;
        return res.json({
            user: currentUser
        })
    }
}
    
//------------------------------------------------------------Funcion para obtener un usuario por ID---------------------------------------------------------\\
//Esta funcion maneja la obtencion de la informacion de un usuario especifico a partir de su ID, solo si el usuario que hace la solicitud es un super admin, un manager de la misma empresa, o el mismo usuario.
//Entradas: req.params.userId (ID del usuario a obtener)
//Salida: JSON con la informacion del usuario si la operacion es exitosa, o un mensaje de error si no lo es.
const getUserByIdHandler = async (req, res) =>{
    const {id} = req.params;
    const requestingUser = req.user;
    const targetUserId = parseInt(id);
    if (isNaN(targetUserId)){
        return res.status(400).json({message: "ID de usuario invalido"});
    }
    try{
        const targetUser = await prisma.user.findUnique({
            where: {id_user: targetUserId},
            select: {id_user: true,
                    username: true,
                    email: true
            }
        });
        if (!targetUser){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        const isSuperAdmin = requestingUser.role === process.env.SUPER_ADMIN_ROLE_ID;
        const isSelf = requestingUser.id === targetUserId;
        const isSameCompanyManager = requestingUser.role === process.env.MANAGER_ROLE_ID && requestingUser.company_id === targetUser.company_id;
        if (!isSuperAdmin && !isSelf && !isSameCompanyManager){
            return res.status(403).json({message: "No autorizado para obtener la informacion de este usuario"});
        }
        res.json({user: targetUser});
    }catch(error){
        res.status(500).json({message: "Error al obtener el usuario"});
    }
}

//------------------------------------------------------------Funcion para obtener los usuarios de una empresa------------------------------------------------------------\\
//Esta funcion maneja la obtencion de la informacion de los usuarios asociados a una empresa especifica a partir del ID de la empresa.
//Entradas: req.params.companyId (ID de la empresa a la que pertenecen los usuarios a obtener)
//Salida: JSON con la informacion de los usuarios si la operacion es exitosa, o un mensaje de error si no lo es.
const getUsersByCompanyHandler = async (req, res) => {
    const requestingUser = req.user;
    console.log("Usuario en getUsersByCompanyHandler: ", requestingUser);
    const { companyId } = req.params;
    if (isNaN(parseInt(companyId))){
        return res.status(400).json({message: "ID de empresa invalido"});
    }
    try{
        if (requestingUser.role === process.env.SUPER_ADMIN_ROLE_ID){
            const users = await prisma.user.findMany({
                where: {company_id: parseInt(companyId)},
                select: {id_user: true,
                        username: true,
                        email: true,
                }
            });
        }else if(requestingUser.role === process.env.MANAGER_ROLE_ID && requestingUser.company_id === parseInt(companyId)){
            const users = await prisma.user.findMany({
                where: {company_id: parseInt(companyId), role: process.env.USER_USER_ID}, 
                select: {id_user: true,
                        username: true,
                        email: true,
                }
            });
            res.json({users: users});
        }else{
            res.status(403).json({message: "No autorizado para obtener los usuarios de esta empresa"});
        }
    }catch(error){
        res.status(500).json({message: "Error al obtener los usuarios de la empresa"});
    }
}
//------------------------------------------------------------Funcion para obtener los usuarios activos de una empresa------------------------------------------------------------\\
const getActiveUsersByCompanyHandler = async (req, res) => {
    const { companyId } = req.params;
    const requestingUser = req.user;
    if (isNaN(parseInt(companyId))){
        return res.status(400).json({message: "ID de empresa invalido"});
    }
    try{
        let users = [];
        if (requestingUser.role === process.env.SUPER_ADMIN_ROLE_ID){
            users = await prisma.user.findMany({
                where: {company_id: parseInt(companyId),
                        deletedAt: null},
                select: {id_user: true,
                        username: true,
                        email: true,
                        role: true,
                }
            });
        } else if(requestingUser.role === process.env.USER_MANAGER_ID && requestingUser.companyId === parseInt(companyId)){
            console.log("Manager solicitando usuarios activos de su empresa: ", requestingUser);
            users = await prisma.user.findMany({
                where: {company_id: parseInt(companyId), role: process.env.USER_USER_ID, deletedAt: null},
                select: {id_user: true,
                        username: true,
                        email: true,
                        role: true,
                }
            });
        }else {
            return res.status(403).json({message: "No autorizado para obtener los usuarios de esta empresa"});
        }
        res.json({users: users});
    }catch(error){
        res.status(500).json({message: "Error al obtener los usuarios activos de la empresa"});
    }
}
//------------------------------------------------------------Funcion para obtener los usuarios inactivos de una empresa-------------------------------------\\
const getDeletedUsersByCompanyHandler = async (req, res) => {
    const { companyId } = req.params;
    const requestingUser = req.user;
    if (isNaN(parseInt(companyId))){
        return res.status(400).json({message: "ID de empresa invalido"});
    }
    if(requestingUser.role !== process.env.SUPER_ADMIN_ROLE_ID && !(requestingUser.role === process.env.USER_MANAGER_ID && requestingUser.companyId === parseInt(companyId))){
        return res.status(403).json({message: "No autorizado para obtener los usuarios de esta empresa"});
    }
    try{
        const users = await prisma.user.findMany({
            where: {company_id: parseInt(companyId), 
                deletedAt: {not: null}
            }
        })
        res.json({users: users});
    }catch(error){
        res.status(500).json({message: "Error al obtener los usuarios eliminados de la empresa"});
    }
}
//------------------------------------------------------------Funcion para crear un nuevo manager------------------------------------------------------------\\
//Esta funcion maneja la creacion de un nuevo manager en la base de datos.
//Entradas: req.body.id (id de la compañia) , req.body.username (nombre de usuario), req.body.email (correo electronico), req.body.password (contraseña), req.body.companyId (ID de la empresa asociada), req.body.phone (numero de telefono, opcional)
//Salida: JSON con mensaje de manager creado si la operacion es exitosa, o un mensaje de error si no lo es.
const createManagerHandler = async (req, res) => {
    const {companyId, username, email, password, phone} = req.body;
    const requestingUser = req.user;

    if (requestingUser.role !== process.env.SUPER_ADMIN_ROLE_ID){
        return  res.status(403).json({message: "No autorizado para crear managers"});
    }
    try{
        const company = await prisma.company.findUnique({
            where: {id_company: parseInt(companyId)},
        });
        if (!company){
            return res.status(404).json({message: "Empresa no encontrada"});
        }

        const hashedPassword = await argon2.hash(password);

        const newManager = await prisma.user.create({
            data:{
                username: username.toLowerCase(),
                email: email,
                password: hashedPassword,
                role: process.env.USER_MANAGER_ID,
                company_id: parseInt(companyId),
                phone: phone,
            },
            select: {
                id_user: true,
                username: true,
                email: true,
                phone: true,
                role: true,
                company_id: true
            }
        });
        res.status(201).json({message: "Manager creado exitosamente", user: newManager});
    }catch(error){
        if (error.code === 'P2002'){
            return res.status(409).json({message: "El correo electronico o el nombre ya esta en uso"});
        }
        res.status(500).json({message: "Error al crear el manager"});
        
    }
}
//------------------------------------------------------------Funcion para actualizar un usuario------------------------------------------------------------\\
//Esta funcion maneja la actualizacion de la informacion de un usuario en la base de datos.
//Entradas: req.params.userId (ID del usuario a actualizar), req.body.name (nuevo nombre de usuario, opcional), req.body.email (nuevo correo electronico, opcional), req.body.password (nueva contraseña, opcional), req.body.phone (nuevo numero de telefono, opcional)
//Salida: JSON con Mensaje de exito si la operacion es exitosa, o un mensaje de error si no lo es.
const updateUserHandler = async (req, res) => {
    const { id } = req.params;
    const { username, email, password, phone, role} = req.body;
    const currentUser = req.user;
    const targetUserId = parseInt(id);
    if (isNaN(targetUserId)){
        return res.status(400).json({message: "ID de usuario invalido"});
    }

    try{
        const targetUser = await prisma.user.findUnique({
            where: { id_user: targetUserId },
            select: {id_user: true, 
                    role: true,
                    company_id: true,
            }
        });
        console.log("Usuario objetivo: ", targetUser);
        console.log("companyId del usuario solicitante: ", currentUser.companyId);
        console.log(currentUser)
        if (!targetUser){
            return res.status(404).json({ message: "Usuario no encontrado" });
        }
        console.log(typeof targetUser.company_id, " ", typeof currentUser.companyId);
        console.log(currentUser.id, " ", targetUserId, " ", currentUser.role, " ", targetUser.role, " ", targetUser.company_id, " ", currentUser.companyId);

        if (currentUser.id === targetUserId || currentUser.role === process.env.SUPER_ADMIN_ROLE_ID || (currentUser.role === process.env.USER_MANAGER_ID && targetUser.role === process.env.USER_USER_ID && targetUser.company_id === currentUser.companyId)){ //Solo el mismo usuario, un super admin, o un manager de la misma empresa pueden actualizar el usuario
            const updatedData = {};
            if (username) updatedData.username = username;
            if (email) updatedData.email = email;
            if (phone) updatedData.phone = phone;
            if (password) updatedData.password = await argon2.hash(password);
            if (role) updatedData.role = role;
            console.log("datos a actualizar: ", updatedData);
            const updateUser = await prisma.user.update({
                where: { id_user: targetUserId },
                data: updatedData,
                select: {
                    id_user: true,
                    username: true,
                    email: true,
                    phone: true,
                    role: true,
                    company_id: true
                }
            })
            res.json({message: "Usuario actualizado exitosamente", user: updateUser});
        }else{
            return res.status(403).json({message: "No autorizado para actualizar este usuario"});
        }
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({ message: "El correo electronico o el nombre ya esta en uso" });
        }
        res.status(500).json({ message: "Error al actualizar el usuario"});
    }
}
//------------------------------------------------------------Funcion para eliminar un usuario------------------------------------------------------------\\
//Esta funcion maneja la eliminacion de un usuario en la base de datos.
//Entradas: req.params.userId (ID del usuario a eliminar)
//Salida: JSON con Mensaje de exito si la operacion es exitosa, o un mensaje de error si no lo es.
const deleteUserHandler = async (req, res) => {
    const {id} = req.params;
    const currentUser = req.user;
    const targetUserId = parseInt(id);
    if(isNaN(targetUserId)){
        return res.status(400).json({message: "ID de usuario invalido"});
    }
    if (currentUser.id === targetUserId){
        return res.status(400).json({message: "No se puede eliminar a si mismo"});
    }
    try{
        const targetUser = await prisma.user.findUnique({
            where: {id_user: targetUserId},
            select:{id_user: true,
                    role: true,
                    company_id: true,
            }
        });
        if(!targetUser){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        if(currentUser.role === process.env.USER_MANAGER_ID){
            if(targetUser.role !== process.env.USER_USER_ID || targetUser.company_id !== currentUser.company_id){
                return res.status(403).json({message: "No autorizado para eliminar este usuario"});
            }  
        }
        await prisma.user.update({
        where:{id_user: targetUserId},
        data:{deletedAt: new Date()},
        })
        res.json({message: "Usuario eliminado exitosamente"});
    }catch (error){
        res.status(500).json({message: "Error al eliminar el usuario"});
    }
    
}
//------------------------------------------------------------Funcion para restarurar un usuario------------------------------------------------------------\\
//Esta funcion maneja la restauracion de un usuario eliminado en la base de datos.
//Entradas: req.params.userId (ID del usuario a restaurar)
//Salida: JSON con Mensaje de exito si la operacion es exitosa, o un mensaje de error si no lo es.
const restoreUserHandler = async (req,res) =>{
    const {id} = req.params;
    const currentUser = req.user;
    const targetUserId = parseInt(id);
    if(isNaN(targetUserId)){
        return res.status(400).json({message: "ID de usuario invalido"});
    }
    try{
        const targetUser = await prisma.user.findUnique({
            where: {id_user: targetUserId},
        });
        if(!targetUser){
            return res.status(404).json({message: "Usuario no encontrado"});
        }
        const isSuperAdmin = currentUser.role === process.env.SUPER_ADMIN_ROLE_ID;
        const isSameCompanyManager = currentUser.role === process.env.USER_MANAGER_ID && currentUser.company_id === targetUser.company_id;

        if (!isSuperAdmin && !isSameCompanyManager){
            return res.status(403).json({message: "No autorizado para restaurar este usuario"});
        }

        await prisma.user.update({
            where: {id_user: targetUserId},
            data: {deletedAt:null}
        })

        res.json({message: "Usuario restaurado exitosamente"});
    }catch(error){
        res.status(500).json({message: "Error al restaurar el usuario"});
    }
}

//------------------------------------------------------------Funcion para crear Usuario Interno------------------------------------------------------------\\
//Esta funcion maneja la creacion de un nuevo usuario interno en la base de datos.
//Entradas: req.body.companyId (id de la compañia) ,req.body.username (nombre de usuario), req.body.email (correo electronico), req.body.password (contraseña), req.body.phone (numero de telefono, opcional)
//Salida: JSON con mensaje de usuario creado si la operacion es exitosa, o un mensaje de error si no lo es.
const createInternalUserHandler = async (req,res) =>{
    const {companyId, username, email, password, phone} = req.body;

    const requestingUser = req.user;
    console.log("Usuario solicitante: ", requestingUser);
    try{
        let targetCompanyId;
        if (requestingUser.role === process.env.SUPER_ADMIN_ROLE_ID){
            if (!companyId){ //Solo este caso lleva el if, pq los otros roles sacan la id desde si mismo, mientras que el super admin lo elige en un combobox
                return res.status(400).json({message: "ID de la compañia requerido"});
            }
            targetCompanyId = parseInt(companyId);
        }else if(requestingUser.role === process.env.USER_MANAGER_ID){

            targetCompanyId = requestingUser.companyId;   
        }else{
            return res.status(403).json({message: "No autorizado para crear usuarios internos"});
        }
        const company = await prisma.company.findUnique({
            where: {id_company: targetCompanyId},
        });
        if (!company){
            return res.status(404).json({message: "Empresa no encontrada"});
        }

        const hashedPassword = await argon2.hash(password);
        const newUser = await prisma.user.create({
            data:{
                username: username.toLowerCase(),
                email: email,
                password:hashedPassword,
                role: process.env.USER_USER_ID,
                phone: phone,
                company_id : targetCompanyId,
            },
            select: {
                id_user: true,
                username: true,
                email: true,
                role: true,
                company_id: true
            }
        });
        res.status(201).json({ message: "Usuario interno creado exitosamente", user: newUser});
    }catch(error){
        if (error.code === 'P2002'){
            return res.status(409).json({message: "El correo electronico o el nombre ya esta en uso"});
        }
        console.error("Error al crear usuario interno: ", error);
        res.status(500).json({message: "Error al crear el usuario interno"});
    }
}

module.exports = { createManagerHandler, updateUserHandler, deleteUserHandler, createInternalUserHandler, restoreUserHandler, getAllActiveUsersHandler, getAllDeletedUsersHandler, getAllUsersHandler, getUserByIdHandler, getUsersByCompanyHandler, getMyDataHandler, getActiveUsersByCompanyHandler, getDeletedUsersByCompanyHandler};