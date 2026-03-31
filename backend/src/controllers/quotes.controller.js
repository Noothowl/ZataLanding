const { prisma } = require('../prismaClient');

const createQuote = async (req, res) => {
    try {
        const { productName, nombre, organizacion, email, telefono, mensaje } = req.body;

        const newQuote = await prisma.quoteRequest.create({
            data: {
                productName: productName,
                name: nombre,
                organization: organizacion,
                email: email,
                phone: telefono || null,
                message: mensaje
            }
        });

        res.status(201).json({ 
            success: true, 
            message: "Requerimiento táctico registrado con éxito.",
            data: newQuote 
        });

    } catch (error) {
        console.error("Error al registrar la cotización:", error);
        res.status(500).json({ success: false, message: "Falla en el servidor al guardar los datos." });
    }
};

module.exports = { createQuote };