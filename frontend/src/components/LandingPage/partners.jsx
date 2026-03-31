import Carabineros from "../../assets/carabineros.png";
import Prosegur from "../../assets/prosegur.png";
import Brinks from "../../assets/brinks.png";
import FAE from "../../assets/sello-fae.png";
import Japon from "../../assets/japon.png";

export default function Partners() {
    const partners = [
        { 
            id: 1, 
            name: "Carabineros de Chile",
            icon: Carabineros 
        },
        { 
            id: 2, 
            name: "Prosegur",
            icon: Prosegur
        },
        {   id: 3, 
            name: "BRINKS Chile", 
            icon: Brinks
        },
        {   id: 4, 
            name: "Fuerzas Aereas Ecuatorianas", 
            icon: FAE 
        },
        {   id: 5, 
            name: "Fuerzas de Autodefensa de Japón", 
            icon: Japon 
        },
    ];

    return (
        <section className="py-10 md:py-14 bg-black border-b border-zinc-800/50">
            <div className="max-w-7xl mx-auto px-6 sm:px-12">

                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-[11px] md:text-xs font-bold text-green-500 uppercase tracking-[0.2em] mb-4">
                        Alianzas Estratégicas
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-6">
                        Respaldados por instituciones líderes
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                        Fuerzas de orden público y corporaciones de seguridad privada confían en los sistemas de simulación ZATA para estandarizar su entrenamiento y preparar a sus operadores ante escenarios críticos.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 lg:gap-24">
                    {partners.map((partner) => (
                        <div 
                            key={partner.id} 
                            title={partner.name}
                            className="flex items-center justify-center md:opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default"
                        >
                            {partner.icon ? (
                                <img 
                                    className="object-contain" 
                                    src={partner.icon} 
                                    alt={`Logo de ${partner.name}`} 
                                    style={{ height: "100px", width: "150px" }} 
                                />
                            ) : (
                                <div className="h-[100px] w-[150px] bg-zinc-900 rounded-md border border-zinc-800 flex items-center justify-center">
                                    <span className="text-zinc-700 text-xs font-bold uppercase tracking-wider">Próximamente</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}