import { useNavigate } from 'react-router-dom';

export default function AudienceSegments() {
    const navigate = useNavigate();

    const segments = [
        {
            id: 1, 
            title: "DEFENSA", 
            color: "text-green-500",
            description: "Disuasión remota y control de accesos para infraestructuras críticas."
        },
        {
            id: 2, 
            title: "SEGURIDAD PÚBLICA", 
            color: "text-blue-500",
            description: "Entrenamiento de proximidad y toma de decisiones para fuerzas de orden público."
        }, 
        {
            id: 3, 
            title: "DEPORTE", 
            color: "text-red-500",
            description: "Simulación de precisión y velocidad para competidores de IPSC y tiro dinámico."
        },
        {
            id: 4, 
            title: "CIVIL", 
            color: "text-zinc-400",
            description: "Fundamentos de legítima defensa y protección del hogar para ciudadanos responsables."
        }
    ];

    const handleNavigation = (title) => {
        const slug = title
            .toLowerCase()
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, '-');
            
        navigate(`/beneficios/${slug}`);
    };

    return (
        <section className="bg-black py-2 lg:py-16 border-b border-zinc-800/50">
            <div className="max-w-7xl mx-auto px-6 sm:px-12">
                
                <h2 className="text-center text-sm font-bold text-zinc-500 uppercase tracking-widest mb-6 lg:mb-10 mt-4 lg:mt-0">
                    Soluciones por Sector
                </h2>
                <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-zinc-800">
                    
                    {segments.map(segment => (
                        <div 
                            key={segment.id} 
                            className="flex-1 py-5 lg:py-4 px-4 lg:px-4 flex flex-col items-center lg:items-start text-center lg:text-left group"
                        >
                            <button 
                                onClick={() => handleNavigation(segment.title)}
                                className="flex items-center gap-2 mb-2 lg:mb-3 cursor-pointer outline-none focus:ring-2 focus:ring-zinc-700 rounded"
                            >
                                <h3 className={`text-lg md:text-xl ${segment.color} font-black tracking-wider transition-colors group-hover:text-white`}>
                                    {segment.title}
                                </h3>
                                <svg className={`w-5 h-5 ${segment.color} opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>
                            
                            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs">
                                {segment.description}
                            </p>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    ); 
}