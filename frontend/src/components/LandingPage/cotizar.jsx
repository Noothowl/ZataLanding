import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/axios';
import { getImageUrl } from '../../utils/imageHelper';

const fetchProductById = async (id) => {
    const response = await api.get(`/productos/${id}`);
    return response.data;
};

export default function Cotizar() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nombre: '',
        organizacion: '',
        email: '',
        telefono: '',
        mensaje: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { data: product, isLoading, isError } = useQuery({
        queryKey: ['producto', id],
        queryFn: () => fetchProductById(id),
        staleTime: 1000 * 60 * 5,
        onSuccess: () => window.scrollTo(0, 0)
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'telefono') {
            const regex = /^[0-9+\-\s]*$/;
            if(value === '' || regex.test(value)) {
                setFormData({ ...formData, telefono: value });
            }
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const telefonoNormalizado = formData.telefono.replace(/\s/g, '');
        try {
            const payload = {
                ...formData,
                telefonoNormalizado,
                productName: product.name 
            };
            const response = await api.post('/cotizaciones', payload);
            if (response.data.success) {
                setIsSubmitting(false);
                setIsSuccess(true);
            }
        } catch (error) {
            console.error("Error al enviar el requerimiento:", error);
            alert("Ocurrió un error en la transmisión. Por favor, intente nuevamente.");
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center font-mono gap-4">
                <div className="w-12 h-12 border-4 border-zinc-800 border-t-green-500 rounded-full animate-spin"></div>
                <span className="text-zinc-500 text-sm tracking-widest uppercase">Estableciendo conexión segura...</span>
            </div>
        );
    }

    if (isError || !product) {
        return (
            <div className="min-h-screen bg-black text-red-500 flex flex-col items-center justify-center font-mono gap-4">
                <p>Error: No se pudo verificar el sistema solicitado.</p>
                <button onClick={() => navigate(-1)} className="text-zinc-400 hover:text-white underline">Volver</button>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center border-t border-zinc-800">
                <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-4">Requerimiento Recibido</h2>
                <p className="text-zinc-400 max-w-md leading-relaxed mb-8">
                    La solicitud para el sistema <span className="text-white font-bold">{product.name}</span> ha sido registrada. Un ingeniero de soluciones ZATA se pondrá en contacto al correo <span className="text-green-500">{formData.email}</span> a la brevedad.
                </p>
                <button 
                    onClick={() => navigate('/')} 
                    className="bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white px-8 py-3 font-bold uppercase tracking-wider text-sm transition-colors rounded-sm"
                >
                    Volver al Inicio
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-zinc-200 pt-24 pb-20 selection:bg-green-500/30">
            <div className="max-w-7xl mx-auto px-6 sm:px-12">
                
                <button onClick={() => navigate(-1)} className="text-zinc-500 hover:text-white mb-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors group">
                    <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Cancelar Operación
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
                    
                    <div className="lg:col-span-5 lg:sticky lg:top-32 bg-zinc-950 border border-zinc-800/80 rounded-lg p-8 relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-64 h-64 bg-${product.themeColor || 'green'}-500/10 blur-[80px] rounded-full`}></div>
                        
                        <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-6">Cotizando Sistema</h3>
                        
                        <div className="flex items-center justify-center p-6 bg-black border border-zinc-800 rounded-md mb-8 h-48">
                            <img src={getImageUrl(product.image)} alt={product.name} className="max-h-full object-contain drop-shadow-lg" />
                        </div>
                        
                        <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">{product.name}</h2>
                        <p className="text-zinc-400 text-sm mb-6">{product.shortDescription}</p>
                        
                        <div className="flex flex-col gap-3 pt-6 border-t border-zinc-800/80">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-500 font-mono">ID Sistema</span>
                                <span className="text-zinc-300 font-bold font-mono">00{product.producto_id}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-500 font-mono">Categoría</span>
                                <span className="text-zinc-300 font-bold uppercase">{product.category}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-500 font-mono">Nivel Acceso</span>
                                <span className={product.exclusive ? "text-red-400 font-bold uppercase" : "text-green-400 font-bold uppercase"}>
                                    {product.exclusive ? 'Restringido' : 'Público'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 bg-zinc-900/30 border border-zinc-800/50 rounded-lg p-8 lg:p-12">
                        <div className="mb-10">
                            <h1 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">Formulario de Requerimiento</h1>
                            <p className="text-zinc-400 text-sm">Por favor, complete sus datos institucionales. Nuestro equipo evaluará la factibilidad y se pondrá en contacto.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Nombre Completo</label>
                                    <input 
                                        type="text" name="nombre" required
                                        value={formData.nombre} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-md focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                                        placeholder="Ej. Juan Pérez"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Organización / Agencia</label>
                                    <input 
                                        type="text" name="organizacion" required
                                        value={formData.organizacion} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-md focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                                        placeholder="Ej. Carabineros de Chile"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Correo Institucional</label>
                                    <input 
                                        type="email" name="email" required
                                        value={formData.email} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-md focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                                        placeholder="usuario@institucion.cl"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Teléfono de Contacto</label>
                                    <input 
                                        type="tel" name="telefono"
                                        value={formData.telefono} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-md focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
                                        placeholder="+56 9 1234 5678"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Especificaciones del Requerimiento</label>
                                <textarea 
                                    name="mensaje" rows="4" required
                                    value={formData.mensaje} onChange={handleChange}
                                    className="w-full bg-black border border-zinc-800 text-white px-4 py-3 rounded-md focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors resize-none"
                                    placeholder="Describa la cantidad de operadores a entrenar, infraestructura disponible y requerimientos de hardware..."
                                ></textarea>
                            </div>

                            <p className="text-[10px] text-zinc-600 uppercase tracking-widest text-center mt-4">
                                Toda la información proporcionada es confidencial y será procesada bajo protocolos de seguridad.
                            </p>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full py-4 font-bold uppercase tracking-wider transition-all rounded-md flex items-center justify-center gap-3
                                    ${isSubmitting ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-white hover:bg-zinc-200 text-black shadow-[0_0_20px_rgba(255,255,255,0.1)]'}
                                `}
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-zinc-500 border-t-white rounded-full animate-spin"></div>
                                        Procesando Datos...
                                    </>
                                ) : (
                                    "Enviar Requerimiento"
                                )}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
}