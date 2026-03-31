const { prisma } = require('../prismaClient');

const getProducts = async (req, res) => {
    try{
        const productos = await prisma.product.findMany({
            where: {
                isActive: true
            },
            include: {
                category: true
            }
        });

        const productosFormateados = productos.map(producto => ({
            producto_id: producto.id_product,
            category: producto.category.name,
            name: producto.name,
            icon: producto.icon,
            image: producto.image_url,
            background: producto.backgroundImage,
            exclusive: producto.exclusive,
            summary: producto.summary,
            slogan: producto.slogan,
            shortDescription: producto.shortDescription,
            detailedDescription: producto.detailedDescription,
            ctaText: producto.ctaText,
            features: producto.features,

            themeColor: producto.themeColor
        }));

        res.status(200).json(productosFormateados);
    }catch(error){
        res.status(500).json({ message: "Error interno del servidor al cargar los productos" });
    }
}
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const producto = await prisma.product.findUnique({
            where: { id_product: parseInt(id) },
            include: { category: true }
        });
        
        if (!producto) return res.status(404).json({ message: "Producto no encontrado" });

        const productoFormateado = {
            producto_id: producto.id_product,
            category: producto.category.name,
            name: producto.name,
            image: producto.image_url,
            background: producto.backgroundImage,
            exclusive: producto.exclusive,
            slogan: producto.slogan,
            shortDescription: producto.shortDescription,
            detailedDescription: producto.detailedDescription,
            features: producto.features,
            themeColor: producto.themeColor,
            ctaText: producto.ctaText
        };

        res.status(200).json(productoFormateado);
    } catch (error) {
        res.status(500).json({ message: "Error del servidor" });
    }
}
module.exports = {getProducts, getProductById};