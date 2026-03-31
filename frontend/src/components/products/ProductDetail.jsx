import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/axios'; 
import { useAuth } from '../../context/AuthContext';
import { getImageUrl } from '../../utils/imageHelper';
const fetchProductById = async (id) => {
    try {
        const response = await api.get(`/productos/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching product detail:', error);
        throw error;
    }
};

export default function ProductDetail() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth(); 

    const { data: product, isLoading, isError } = useQuery({
        queryKey: ['producto', id],
        queryFn: () => fetchProductById(id),
        staleTime: 1000 * 60 * 5,
        onSuccess: () => window.scrollTo(0, 0)
    });

    if (isLoading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center font-mono gap-4">
                <div className="w-12 h-12 border-4 border-zinc-800 border-t-green-500 rounded-full animate-spin"></div>
                <span className="text-zinc-500 text-sm tracking-widest uppercase">Desencriptando sistema...</span>
            </div>
        );
    }

    if (isError || !product) {
        return (
            <div className="min-h-screen bg-black text-red-500 flex flex-col items-center justify-center font-mono gap-4">
                <p>Error: No se pudo localizar el sistema en la base de datos.</p>
                <button onClick={() => navigate(-1)} className="text-zinc-400 hover:text-white underline">Volver</button>
            </div>
        );
    }
    if (product.exclusive && !isAuthenticated) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center font-mono gap-4 px-6 text-center">
                <div className="text-red-500 text-6xl mb-4">🔒</div>
                <h2 className="text-2xl text-white uppercase tracking-widest font-black">Acceso Restringido</h2>
                <p className="text-sm text-zinc-500 max-w-md leading-relaxed mb-4">
                    Este sistema de simulación táctica es de nivel confidencial. Requiere credenciales autorizadas de ZATA Systems para visualizar sus especificaciones técnicas.
                </p>
                <div className="flex gap-4">
                    <button onClick={() => navigate('/login')} className="bg-white hover:bg-zinc-200 text-black px-6 py-2.5 font-bold uppercase tracking-wider text-xs rounded-sm transition-colors">
                        Iniciar Sesión
                    </button>
                    <button onClick={() => navigate(-1)} className="border border-zinc-700 hover:border-zinc-500 text-zinc-300 px-6 py-2.5 font-bold uppercase tracking-wider text-xs rounded-sm transition-colors">
                        Regresar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-zinc-200 selection:bg-green-500/30">
            
            <div 
                className={`relative w-full pt-32 pb-16 min-h-[40vh] flex flex-col justify-end border-b border-zinc-800/50 ${
                    !product.backgroundImage ? 'bg-gradient-to-br from-zinc-900 via-black to-zinc-950' : 'bg-cover bg-center bg-no-repeat'
                }`} 
                style={product.backgroundImage ? { backgroundImage: `url(${product.backgroundImage})` } : {}}
            >
                <div className={`absolute inset-0 ${product.backgroundImage ? 'bg-black/80 backdrop-blur-[2px]' : 'bg-black/40'}`}></div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full">
                    <button onClick={() => navigate(-1)} className="text-zinc-400 hover:text-white mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors group">
                        <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Volver al catálogo
                    </button>
                    
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-300 text-[10px] font-bold uppercase tracking-widest rounded-sm">
                            {product.category}
                        </span>
                        <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">
                            SKU: ZATA-{product.producto_id.toString().padStart(3, '0')}
                        </span>
                    </div>
                    
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-white uppercase tracking-tighter mb-4">
                        {product.name}
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-green-500 font-bold tracking-wide">
                        {product.slogan}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                
                <div className="lg:col-span-7 space-y-10">
                    <div>
                        <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4 border-b border-zinc-800 pb-2">
                            Resumen Operativo
                        </h2>
                        <p className="text-zinc-300 text-lg md:text-xl leading-relaxed font-medium">
                            {product.shortDescription}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4 border-b border-zinc-800 pb-2">
                            Descripción Técnica
                        </h2>
                        <div className="prose prose-invert prose-zinc max-w-none">
                            <p className="text-zinc-400 leading-loose">
                                {product.detailedDescription}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-8">
                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-8 flex items-center justify-center relative overflow-hidden group min-h-[300px]">
                        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 blur-[60px] rounded-full opacity-20 bg-${product.themeColor || 'green'}-500 transition-opacity group-hover:opacity-40`}></div>
                        <img 
                            src={getImageUrl(product.image)} 
                            alt={product.name} 
                            className="relative z-10 w-full max-w-[300px] object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-6 text-center">
                        <h3 className="text-white font-bold mb-2">¿Interesado en este sistema?</h3>
                        <p className="text-zinc-500 text-sm mb-6">Nuestros ingenieros prepararán una propuesta adaptada a tu infraestructura.</p>
                        <button 
                            onClick={() => navigate(`/cotizar/${product.producto_id}`)}
                            className="w-full bg-white hover:bg-zinc-200 text-black px-8 py-3.5 font-bold uppercase tracking-wider transition-colors rounded-md shadow-lg"
                        >
                            {product.ctaText || "Solicitar Cotización"}
                        </button>
                    </div>
                </div>
            </div>

            {product.features && product.features.length > 0 && (
                <div className="border-t border-zinc-800/50 bg-zinc-950 py-20">
                    <div className="max-w-7xl mx-auto px-6 sm:px-12">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-black text-white tracking-tighter mb-4">
                                Capacidades del Sistema
                            </h2>
                            <p className="text-zinc-500">Características principales integradas de fábrica.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {product.features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-4 bg-black border border-zinc-800/80 p-6 rounded-lg hover:border-zinc-600 transition-colors">
                                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-500">
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                                    </div>
                                    <p className="text-zinc-300 font-medium leading-relaxed">
                                        {feature}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}