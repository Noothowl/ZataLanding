import { useEffect } from 'react';
import logo from '../../assets/logo_zata.webp';

export default function AboutUs() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-black text-zinc-200 font-sans">
            <div className="relative w-full h-[30vh] min-h-[300px] flex items-center justify-center bg-cover bg-center border-b border-zinc-900" style={{ backgroundImage: "url('')" }}>
                <div className="absolute inset-0 bg-black/80"></div>
                <div className="relative z-10 text-center px-6">
                    <div className="text-green-500 text-sm font-mono tracking-widest uppercase mb-4">
                        [ Operaciones e Ingeniería ]
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white uppercase tracking-tight">
                        Sobre <span className="text-zinc-500">Nosotros</span>
                    </h1>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-white uppercase tracking-widest border-l-4 border-green-500 pl-4">
                        Nuestra Identidad
                    </h2>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        ZATA Tecnología y Desarrollo nace con una directriz operativa clara: elevar los estándares de seguridad a través de la innovación inquebrantable. Proveemos sistemas y equipamiento de última generación diseñados para proteger el activo más valioso: nuestros colaboradores y los clientes a los que sirven.
                    </p>
                    <h2 className="text-3xl font-bold text-white uppercase tracking-widest border-l-4 border-green-500 pl-4">
                        Nuestra Filosofía
                    </h2>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        En entornos donde el margen de error es nulo, creemos firmemente que el conocimiento táctico, respaldado por la ventaja tecnológica adecuada, es el único camino hacia el éxito institucional. No solo desarrollamos productos; forjamos soluciones de alto estándar que garantizan operaciones más seguras, eficientes y preparadas para los desafíos del mañana.
                    </p>
                </div>
                <div className="relative w-full h-70  min-h-[100px] rounded-sm overflow-hidden border border-zinc-800">
                    <div className="absolute inset-0 bg-green-500/10 mix-blend-overlay z-10"></div>
                    <img 
                        src={logo} 
                        alt="Equipo de ingeniería" 
                        className="absolute inset-0 w-full h-full opacity-70 hover:grayscale-0 hover:opacity-100 transition duration-700"
                    />
                </div>
            </div>
            <div className="bg-zinc-950 border-t border-zinc-900 py-20 px-6 sm:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white uppercase tracking-widest">
                            Pilares de<span className="text-green-500"> Zata</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-black border border-zinc-800 p-8 rounded-sm hover:border-green-600 transition-colors">
                            <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4">Nuestra Misión</h3>
                            <p className="text-zinc-500 leading-relaxed">
                                Proveer tecnología y equipamiento del más alto estándar, garantizando la integridad de los operadores y la excelencia en el servicio de nuestros clientes.
                            </p>
                        </div>
                        <div className="bg-black border border-zinc-800 p-8 rounded-sm hover:border-green-600 transition-colors">
                            <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4">Nuestra Visión</h3>
                            <p className="text-zinc-500 leading-relaxed">
                                Convertirnos en el aliado tecnológico definitivo de las instituciones de seguridad y defensa, demostrando que la innovación es la clave del éxito operativo.
                            </p>
                        </div>
                        <div className="bg-black border border-zinc-800 p-8 rounded-sm hover:border-green-600 transition-colors">
                            <h3 className="text-xl font-bold text-white uppercase tracking-widest mb-4">Nuestra Ventaja</h3>
                            <p className="text-zinc-500 leading-relaxed">
                                La convergencia entre conocimiento especializado y desarrollo tecnológico. Entendemos los desafíos del terreno y construimos las herramientas exactas para superarlos.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}