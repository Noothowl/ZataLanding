import { Link, useLocation } from 'react-router-dom';

export default function Footer() {
    const location = useLocation();
    if (location.pathname.startsWith('/dashboard')) {
        return null; 
    }
    return (
        <footer className="bg-zinc-950 border-t border-zinc-900 pt-20 pb-8 text-sm">
            <div className="max-w-7xl mx-auto px-6 sm:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-extrabold text-white tracking-tight">
                            ZATA <span className="text-green-500">Tecnología y desarrollo</span>
                        </h2>
                        <p className="text-zinc-400 leading-relaxed pr-4">
                            Sistemas de entrenamiento inmersivo y simulación táctica de próxima generación para fuerzas de seguridad y operadores civiles.
                        </p>
                        {/* Redes sociales, ver cuales tiene la empresa y agregar los íconos correspondientes
                        <div className="flex gap-4 pt-2">
                            <a href="#" className="text-zinc-500 hover:text-green-500 transition-colors">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                            </a>
                            <a href="#" className="text-zinc-500 hover:text-green-500 transition-colors">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            </a>
                        </div>
                        */}
                    </div>
                    <div>
                        <h3 className="text-white font-bold tracking-widest uppercase mb-6">Soluciones</h3>
                        <ul className="space-y-3">
                            <li><Link to="/" className="text-zinc-400 hover:text-white transition-colors">Entrenamiento</Link></li>
                            <li><Link to="/" className="text-zinc-400 hover:text-white transition-colors">Seguridad</Link></li>
                            {/*
                            <li><Link to="/" className="text-zinc-400 hover:text-white transition-colors">Algo 3</Link></li>
                            <li><Link to="/" className="text-zinc-400 hover:text-white transition-colors">Algo 4</Link></li>
                            */}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold tracking-widest uppercase mb-6">Empresa</h3>
                        <ul className="space-y-3">
                            <li><Link to="/nosotros" className="text-zinc-400 hover:text-white transition-colors">Sobre Nosotros</Link></li>
                            {/* 
                            <li><Link to="/casos-exito" className="text-zinc-400 hover:text-white transition-colors">Casos de Éxito</Link></li> 
                            <li><Link to="/noticias" className="text-zinc-400 hover:text-white transition-colors">Prensa y Noticias</Link></li>
                            */}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-bold tracking-widest uppercase mb-6">Ubicación</h3>
                        <div className="w-full h-36 mb-4 rounded-sm overflow-hidden border border-zinc-800 hover:border-green-500 transition-colors">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d418.063875734695!2d-71.51705359436417!3d-33.04301112338133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689df2e416725cd%3A0x8218ef6f74565969!2sEdificio%20Reitz%20II%2C%20Vi%C3%B1a%20del%20Mar!5e0!3m2!1ses!2scl!4v1773027215000!5m2!1ses!2scl"
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Ubicación ZATA"
                            ></iframe>
                        </div>
                        <ul className="space-y-2 text-zinc-400 text-xs">
                            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <span className="text-green-500">✉️</span> contacto@zatatech.io
                            </li>
                            <li className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                                <span className="text-green-500">📞</span> +56 966569650
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
                    <p>&copy; {new Date().getFullYear()} ZATA Tecnología y desarrollo. Todos los derechos reservados.</p>
                    {/* 
                    <div className="flex gap-6">
                        <Link to="/privacidad" className="hover:text-zinc-300 transition-colors">Política de Privacidad</Link>
                        <Link to="/terminos" className="hover:text-zinc-300 transition-colors">Términos de Servicio</Link>
                    </div>
                    */}
                </div>

            </div>
        </footer>
    );
}