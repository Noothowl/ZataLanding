import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const sectorData = {
    'defensa': {
        title: "Defensa Perimetral y de Recintos",
        hook: "Disuasión remota y control de accesos para infraestructuras críticas.",
        description: "La seguridad física de instalaciones estratégicas requiere neutralizar amenazas sin exponer al personal de guardia. ZATA diseña sistemas de contención mecanizada de alta fiabilidad, como el Drop-Shock System, ideales para puntos de control, pasillos canalizadores y perímetros, permitiendo repeler intrusiones a distancia mediante disuasión sonora.",
        color: "text-green-500",
        bgGlow: "bg-green-500",
        benefits: [
            { title: "Protección de Accesos", desc: "Asegura garitas, puertas principales y zonas de embudo bloqueando el avance táctico de intrusos." },
            { title: "Despliegue a Distancia", desc: "Activación remota de mecanismos disuasivos mediante señales encriptadas, manteniendo al operador a salvo." },
            { title: "Disuasión Inmediata", desc: "Interrumpe alteraciones del orden o intentos de brecha perimetral de forma instantánea y no letal." }
        ]
    },
    'seguridad-pública': {
        title: "Seguridad Pública y Orden",
        hook: "Control absoluto y toma de decisiones bajo estrés máximo.",
        description: "Las fuerzas de seguridad requieren entrenar la memoria muscular y el criterio del uso de fuerza. Con nuestra línea de polígonos virtuales MK2 y MK3, ofrecemos desde plataformas de formato completo para academias, hasta sistemas ultracompactos, permitiendo al instructor alterar variables y amenazas en tiempo real.",
        color: "text-blue-500",
        bgGlow: "bg-blue-500",
        benefits: [
            { title: "Control en Tiempo Real", desc: "Aplicación móvil nativa para que el instructor modifique el escenario y el comportamiento de las amenazas en vivo." },
            { title: "Formatos Adaptables", desc: "Instalaciones Full-Footprint (MK2) o de hardware ultracompacto (MK3) según la infraestructura disponible." },
            { title: "Auditoría Balística", desc: "Métricas avanzadas de latencia de disparo, precisión y análisis post-acción para respaldo legal y académico." }
        ]
    },
    'deporte': {
        title: "Tiro Deportivo Dinámico",
        hook: "Milésimas de segundo que definen campeonatos.",
        description: "Una plataforma en desarrollo adaptada específicamente para competidores de élite. ZATA Polígono Deportivo elimina los escenarios tácticos hostiles para enfocarse puramente en la mecánica competitiva: diseño de 'stages', IPSC, USPSA, transiciones y medición matemática de tu Hit-Factor.",
        color: "text-red-500",
        bgGlow: "bg-red-500",
        benefits: [
            { title: "Métricas Competitivas", desc: "Medición exacta de Splits, tiempos de desenfunde (Draw) y transiciones requeridas en competición." },
            { title: "Entorno Estandarizado", desc: "Soporte para armamento deportivo compatible y objetivos metálicos o de cartón bajo reglamentos internacionales." },
            { title: "Stage Builder", desc: "Capacidad para recrear y practicar los escenarios de tu próxima competencia de forma virtual." }
        ]
    },
    'civil': {
        title: "Defensa Civil",
        hook: "Protege lo que más importa con criterio sólido.",
        description: "El porte responsable de armas requiere un entrenamiento que vaya más allá de disparar a un blanco estático. ZATA Polígono Civil es un sistema orientado a ciudadanos responsables, priorizando el manejo seguro de armas de fuego y la toma de decisiones en entornos de protección del hogar.",
        color: "text-zinc-300",
        bgGlow: "bg-zinc-500",
        benefits: [
            { title: "Home Defense", desc: "Escenarios virtuales diseñados específicamente para la protección del hogar y limpieza básica de recintos." },
            { title: "Identificación Positiva", desc: "Entrenamiento en situaciones de baja luminosidad para evitar errores críticos en la oscuridad." },
            { title: "Fundamentos Estrictos", desc: "Módulos de instrucción y evaluación en empuñadura, manipulación segura y protocolos de seguridad." }
        ]
    }
};

export default function BeneficiosSector() {
    const { sector } = useParams(); 
    const navigate = useNavigate();

    const data = sectorData[sector];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [sector]);

    if (!data) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-4xl font-bold text-white mb-4">Sector no encontrado</h1>
                <p className="text-zinc-500 mb-8">El área de especialidad solicitada no está disponible en nuestros registros.</p>
                <button onClick={() => navigate('/')} className="bg-white text-black px-6 py-2 rounded-md font-bold">Volver al Inicio</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-zinc-200 pt-24 pb-20 selection:bg-green-500/30">
            <div className="max-w-7xl mx-auto px-6 sm:px-12">
                
                <button onClick={() => navigate(-1)} className="text-zinc-500 hover:text-white mb-12 flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors group">
                    <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Volver
                </button>

                <div className="relative mb-20">
                    <div className={`absolute -top-10 left-0 w-64 h-64 ${data.bgGlow}/10 blur-[100px] rounded-full pointer-events-none`}></div>
                    
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Soluciones ZATA para</h2>
                            <h1 className={`text-5xl md:text-6xl font-black ${data.color} tracking-tighter mb-6 uppercase`}>
                                {data.title}
                            </h1>
                            <p className="text-2xl md:text-3xl font-bold text-white leading-tight mb-8">
                                "{data.hook}"
                            </p>
                            <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                                {data.description}
                            </p>
                            
                        </div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-10 border-b border-zinc-800 pb-4">
                        Pilares Operativos
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {data.benefits.map((benefit, index) => (
                            <div key={index} className="bg-zinc-900/40 border border-zinc-800/80 p-8 rounded-lg hover:bg-zinc-900 transition-colors">
                                <div className={`w-10 h-10 rounded-full ${data.bgGlow}/20 flex items-center justify-center mb-6`}>
                                    <div className={`w-3 h-3 rounded-full ${data.bgGlow}`}></div>
                                </div>
                                <h4 className="text-lg font-bold text-white mb-3">{benefit.title}</h4>
                                <p className="text-zinc-400 text-sm leading-relaxed">{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}