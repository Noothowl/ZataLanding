import { useState } from 'react';

export default function Contacto() {
    const [formData, setFormData] = useState({
        nombre: '',
        correo: '',
        asunto: '',
        mensaje: ''
    });
    const [enviado, setEnviado] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Lógica de conexión al backend
        setTimeout(() => setEnviado(true), 1000);
    };

    return (
        <div className="min-h-screen bg-black text-zinc-200 pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-6 sm:px-12">
                
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold text-green-500 uppercase tracking-widest mb-3">
                        [ Enlace Directo ]
                    </h2>
                    <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">
                        Contacta a ZATA 
                    </h1>
                    <p className="text-zinc-400 text-lg">
                        Nuestros ingenieros y especialistas están listos para asesorar a tu institución. Déjanos tu requerimiento y responderemos a la brevedad.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    
                    <div className="bg-zinc-950 border border-zinc-800/80 p-8 md:p-12 flex flex-col justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 blur-[100px] rounded-full pointer-events-none"></div>
                        
                        <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-10 border-b border-zinc-800 pb-4">
                            Cuartel General Operativo
                        </h3>
                        
                        <div className="space-y-10 relative z-10">
                            <div className="border-l-2 border-green-500 pl-5">
                                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-1">Ubicación</p>
                                <p className="text-white text-lg">Viña del Mar, Valparaíso</p>
                                <p className="text-zinc-400">Chile</p>
                            </div>

                            <div className="border-l-2 border-green-500 pl-5">
                                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-1">Correo Electrónico</p>
                                <p className="text-white text-lg">contacto@zatatech.io</p>
                                <p className="text-zinc-400 text-sm">Soporte y ventas B2B</p>
                            </div>

                            <div className="border-l-2 border-green-500 pl-5">
                                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-1">Teléfono Directo</p>
                                <p className="text-white text-lg">+56 966569650</p>
                            </div>
                        </div>
                        <div className="mt-14 bg-zinc-900/80 border-l-4 border-zinc-700 p-4">
                            <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                                Aviso de Seguridad: Las transmisiones están protegidas. La información compartida se utiliza exclusivamente para fines de evaluación técnica y comercial.
                            </p>
                        </div>
                    </div>

                    <div className="bg-zinc-900/30 border border-zinc-800/50 p-8 md:p-12">
                        {enviado ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12">
                                <div className="mb-6 border border-green-500 text-green-500 px-6 py-2 font-mono font-bold tracking-widest text-lg bg-green-500/10">
                                    STATUS: OK
                                </div>
                                <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-2">Mensaje Recibido</h3>
                                <p className="text-zinc-400 mb-8">Nuestros especialistas revisarán su consulta y se comunicarán en breve.</p>
                                <button 
                                    onClick={() => setEnviado(false)}
                                    className="border border-zinc-700 hover:border-zinc-500 text-white px-6 py-2 transition-colors text-sm uppercase tracking-widest font-bold"
                                >
                                    Transmitir otro mensaje
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-2">Nombre / Organización</label>
                                    <input 
                                        type="text" name="nombre" required
                                        value={formData.nombre} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-green-500 transition-colors"
                                        placeholder="Ej. Juan Pérez - Academia Táctica"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-2">Correo Institucional</label>
                                    <input 
                                        type="email" name="correo" required
                                        value={formData.correo} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-green-500 transition-colors"
                                        placeholder="correo@institucion.com"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-2">Asunto</label>
                                    <input 
                                        type="text" name="asunto" required
                                        value={formData.asunto} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-green-500 transition-colors"
                                        placeholder="Ej. Información sobre ZATA MK3"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest block mb-2">Mensaje</label>
                                    <textarea 
                                        name="mensaje" rows="4" required
                                        value={formData.mensaje} onChange={handleChange}
                                        className="w-full bg-black border border-zinc-800 text-white px-4 py-3 focus:outline-none focus:border-green-500 transition-colors resize-none"
                                        placeholder="Detalle su requerimiento o consulta..."
                                    ></textarea>
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-white hover:bg-zinc-200 text-black px-8 py-3.5 font-bold uppercase tracking-wider transition-colors shadow-lg mt-4"
                                >
                                    Transmitir Mensaje
                                </button>
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}