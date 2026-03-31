const { prisma } = require('../prismaClient');
const { get } = require('../routes/users.routes');
//------------------------------------------------------------Funcion para obtener todas las empresas-----------------------------------------------------\\
const getAllCompaniesHandler = async (req, res) => {
    try{
        const companies = await prisma.company.findMany();
        res.json({companies: companies});
    }catch(error){
        res.status(500).json({message: "Error al obtener las empresas"});
    }
}
//------------------------------------------------------------Funcion para obtener las empresas activas-----------------------------------------------------\\
const getActiveCompaniesHandler = async (req, res) => {
    try{
        const companies = await prisma.company.findMany({
            where: {deletedAt: null},
        });
        res.json({companies: companies});
    }catch(error){
        res.status(500).json({message: "Error al obtener las empresas"});   
    }
}
//------------------------------------------------------------Funcion para obtener las empresas inactivas---------------------------------------------------\\
const getDeletedCompaniesHandler = async (req, res) =>{
    try{
        const companies = await prisma.company.findMany({
            where: {deletedAt: {not: null}}
        })
        res.json({companies: companies});
    }catch(error){
        res.status(500).json({message: "Error al obtener las empresas"});
    }
}
//------------------------------------------------------------Funcion para obtener una empresa por ID-----------------------------------------------------\\
//Esta funcion maneja la obtencion de una empresa especifica a partir de su ID, valida que el ID sea un numero y que la empresa exista en la base de datos.
//Entradas: req.params.id (ID de la empresa a obtener)
//Salida: JSON con la informacion de la empresa si la operacion es exitosa, o un mensaje de error si no lo es.
const getCompanyByIdHandler = async (req, res) => {
    const {id} = req.params;
    if (isNaN(parseInt(id))){
        return res.status(400).json({message: "ID de empresa invalido"});
    }
    try{
        const company = await prisma.company.findUnique({
            where : {id_company: parseInt(id)},
        })
        if (!company){
            return res.status(404).json({message: "Empresa no encontrada"});
        }
        res.json({company: company});
    }catch(error){
        res.status(500).json({message: "Error al obtener la empresa"});
    }
}


//------------------------------------------------------------Funcion para crear una empresa------------------------------------------------------------\\
//Esta funcion maneja la creacion de una nueva empresa en la base de datos.
//Entradas: req.body.name (nombre de la empresa), req.body.slug (identificador unico de la empresa)
//Salida: Respuesta JSON con la informacion de la empresa creada si la operacion es exitosa, o un mensaje de error si no lo es.
const createCompanyHandler = async (req, res) => {
    const {name, slug} = req.body;
    try{
        const newCompany = await prisma.company.create({
            data:{
                name: name,
                slug: slug.toLowerCase(),
            },
            select: {id_company: true, name: true, slug: true},
        });
        res.status(201).json({
            message: "Empresa creada exitosamente",
            company: newCompany,
        });
    }catch (error){
        if (error.code === 'P2002'){
            return res.status(409).json({message: "El slug o nombre de la empresa ya existe"});
        }
        res.status(500).json({message: "Error al crear la empresa", company: newCompany});
    }
}

//------------------------------------------------------------Funcion para actualizar una empresa------------------------------------------------------------\\
//Esta funcion maneja la actualizacion de la informacion de una empresa en la base de datos.
//Entradas: req.params.id (ID de la empresa a actualizar), req.body.name (nuevo nombre de la empresa, opcional), req.body.slug (nuevo slug de la empresa, opcional)
//Salida: JSON con mensaje de empresa actualizada si la operacion es exitosa, o un mensaje de error si no lo es.
const updateCompanyHandler = async (req,res) =>{
    const {id} = req.params;
    const {name, slug} = req.body;
    if (isNaN(parseInt(id))){
        return res.status(400).json({message: "ID de empresa invalido"});
    }
    try{
        const company = await prisma.company.findUnique({
            where: {id_company: parseInt(id)},
        })
        if (!company){
            return res.status(404).json({message: "Empresa no encontrada"});
        }
        const updatedData = {}
        if(name) updatedData.name = name;
        if(slug) updatedData.slug = slug;
        const updatedCompany = await prisma.company.update({
            where: {id_company: parseInt(id)},
            data: updatedData,
            select: {id_company: true, name: true, slug: true},
        })
        res.json({message: "Empresa actualizada exitosamente", company: updatedCompany});
    }catch(error){
        if (error.code === 'P2002'){
            return res.status(409).json({message: "El nombre o slug de la empresa ya existe"});
        }
        res.status(500).json({message: "Error al actualizar la empresa"});
    }
}

//------------------------------------------------------------Funcion para eliminar una empresa------------------------------------------------------------\\
//Esta funcion maneja la eliminacion de una empresa en la base de datos.
//Entradas: req.params.id (ID de la empresa a eliminar)
//Salida: JSON con mensaje de empresa eliminada si la operacion es exitosa, o un mensaje de error si no lo es.
const deleteCompanyHandler = async (req,res) => {
    const {companyId} = req.params;
    if(isNaN(parseInt(companyId))){
        return res.status(400).json({message: "ID de empresa invalido"});
    }
    try{
        const company = await prisma.company.findUnique({
            where: {id_company: parseInt(companyId)},
        })
        if(!company){
            return res.status(404).json({message: "Empresa no encontrada"})
        }
        await prisma.$transaction([
            prisma.company.update({
                where:{id_company: parseInt(companyId)},
                data:{deletedAt: new Date()},
            }),
            prisma.user.updateMany({
                where:{company_id: parseInt(companyId),
                deletedAt: null
                },
                data:{deletedAt: new Date()}
            })
        ]);
        res.json({message: "Empresa eliminada exitosamente"});
    }catch(error){
        res.status(500).json({message: "Error al eliminar la empresa"});
    }
}

//------------------------------------------------------------Funcion para restaurar una empresa------------------------------------------------------------\\
//Esta funcion maneja la restauracion de una empresa previamente eliminada en la base de datos, restaura tanto a la empresa, como a los usuarios que fueron eliminados junto con ella.
//Entradas: req.params.companyId (ID de la empresa a restaurar)
//Salida: JSON con mensaje de empresa restaurada si la operacion es exitosa, o un mensaje de error si no lo es.
const restoreCompanyHandler = async (req,res) => {
    const {companyId} = req.params;
    try{
        const company = await prisma.company.findUnique({
            where: {id_company: parseInt(companyId)},
        })
        if(!company){
            return res.status(404).json({message: "Empresa no encontrada"})
        }
        const dateOfDeletion = company.deletedAt;
        if(!dateOfDeletion){
            return res.status(400).json({message: "La empresa no esta eliminada"});
        }
        await prisma.$transaction([
            prisma.company.update({
                where:{id_company: parseInt(companyId)},
                data:{deletedAt: null},
            }),
            prisma.user.updateMany({
                where:{company_id: parseInt(companyId),
                    deletedAt: {
                        gte: dateOfDeletion
                    },
                },
                data:{deletedAt:null},
            })
        ])
        res.json({message: "Empresa restaurada exitosamente"});
    }catch(error){
        res.status(500).json({message: "Error al restaurar la empresa"});
    }
}
module.exports = { createCompanyHandler, updateCompanyHandler, deleteCompanyHandler, restoreCompanyHandler, getAllCompaniesHandler, getCompanyByIdHandler, getActiveCompaniesHandler, getDeletedCompaniesHandler};