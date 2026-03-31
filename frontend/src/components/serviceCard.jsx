export function ServiceCard({ image, title, description }) {
  return (

    <div className="group relative h-96 w-full min-w-[300px] md:min-w-[350px] overflow-hidden rounded-2xl shadow-xl cursor-pointer">
      
      <div className="absolute inset-0 h-full w-full">
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-125 group-hover:rotate-1" 
        />
        {/* Capa oscura para que el texto se lea (Overlay) */}
        {/* Solo aparece al hacer hover (opacity-0 -> opacity-80) */}
        <div className="absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* 2. EL TEXTO (Aparece sobre la imagen) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-500">
        
        {/* Título: Siempre visible o se mueve un poco? Hagamos que suba */}
        <h3 className="text-2xl font-bold text-white mb-2 translate-y-10 transform opacity-0 transition-all duration-500 delay-100 group-hover:translate-y-0 group-hover:opacity-100">
          {title}
        </h3>
        
        {/* Descripción: Aparece desde abajo */}
        <p className="text-gray-200 text-sm translate-y-10 transform opacity-0 transition-all duration-500 delay-200 group-hover:translate-y-0 group-hover:opacity-100">
          {description}
        </p>
        
        {/* Botón decorativo opcional */}
        <button className="mt-6 rounded-full bg-blue-600 px-6 py-2 text-sm font-semibold text-white opacity-0 transition-all duration-500 delay-300 hover:bg-blue-700 group-hover:opacity-100">
          Ver más →
        </button>
      </div>
    </div>
  );
}