require('dotenv').config(); // Carga las variables de entorno desde el archivo .env
const { prisma } = require('./src/prismaClient');
async function main() {
    console.log("Iniciando despliegue de datos...");

    // 1. Limpieza de tablas
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    // 2. Creación de Categorías Base (Las 4 independientes)
    const catSeguridadPublica = await prisma.category.create({ data: { name: "SEGURIDAD PÚBLICA" } });
    const catDefensa = await prisma.category.create({ data: { name: "DEFENSA" } });
    const catDeporte = await prisma.category.create({ data: { name: "DEPORTE" } });
    const catCivil = await prisma.category.create({ data: { name: "CIVIL" } });

    // 3. Inserción de Sistemas (Productos)
    const productosReales = [
        {
            name: "Polígono Virtual ZATA MK3",
            description: "Sistema de simulación táctica integral en formato ultracompacto con control en tiempo real.",
            summary: "Simulador táctico compacto con control móvil para instructor.", 
            slogan: "Máxima tecnología en formato ultracompacto.", 
            shortDescription: "Toda la potencia de nuestro motor de simulación táctica y control en tiempo real, rediseñada en un hardware de dimensiones reducidas para máxima versatilidad.",
            detailedDescription: "El sistema MK3 es la evolución física de nuestra plataforma de entrenamiento. Comparte el 100% del motor de software de la versión MK2, incluyendo campos estáticos, dinámicos, de reacción y la aplicación de tablet para el instructor. La gran diferencia radica en su ingeniería de hardware: hemos logrado reducir significativamente el tamaño del equipo, permitiendo su instalación en recintos con espacio limitado sin sacrificar inmersión o precisión balística.",
            features: [
                "Hardware ultracompacto de última generación",
                "Software unificado ZATA con modos de reacción",
                "Aplicación de tablet para control del instructor",
                "Métricas avanzadas de latencia y precisión"
            ],
            icon: "Crosshair",
            image_url: "poligono-mk3.png",
            
            themeColor: "blue",
            ctaText: "Solicitar Cotización", 
            exclusive: false,
            isActive: true,
            category_id: catSeguridadPublica.id_category // Asignado a Seguridad Pública
        },
        {
            name: "Polígono Virtual ZATA MK2",
            description: "Simulador de tiro inmersivo de formato completo para academias y centros de instrucción.",
            summary: "Simulación inmersiva Full-Footprint para salas dedicadas.",
            slogan: "Simulación inmersiva de formato completo.",
            shortDescription: "Nuestro simulador de tiro original. Ofrece la experiencia completa de software, modos de reacción y gestión por tablet en una estructura robusta y dedicada.",
            detailedDescription: "El ZATA MK2 es el sistema que sentó el estándar en entrenamiento de fuerzas de seguridad. Ejecutando nuestro software propietario en su totalidad, permite a los operadores entrenar la memoria muscular y la toma de decisiones bajo estrés. Al contar con un hardware de formato completo, es la opción ideal para academias e instituciones que disponen de salas de instrucción dedicadas exclusivamente a la simulación.",
            features: [
                "Hardware de formato completo (Estructura robusta)",
                "Software unificado ZATA con modos de reacción",
                "Aplicación de tablet para control del instructor",
                "Métricas avanzadas de latencia y precisión"
            ],
            icon: "Target",
            image_url: "poligono-mk2.png",
            
            themeColor: "green",
            ctaText: "Solicitar Cotización",
            exclusive: false,
            isActive: true,
            category_id: catSeguridadPublica.id_category // Asignado a Seguridad Pública
        },
        {
            name: "Drop-Shock System",
            description: "Módulo mecanizado de liberación remota para granadas sonoras disuasivas.",
            summary: "Sistema de contención remota para despliegue de granadas sonoras.",
            slogan: "Disuasión sonora de despliegue remoto.",
            shortDescription: "Mecanismo de alta resistencia para el control de masas e interrupción de amenazas a distancia segura.",
            detailedDescription: "Un sistema táctico de contención diseñado para operaciones críticas. Consta de una carcasa de alta resistencia que alberga un servomotor de precisión. Mediante una señal remota encriptada, el mecanismo de retención gira, liberando una granada sonora disuasiva por gravedad. Ideal para puntos de control, pasillos canalizadores o emboscadas defensivas sin exponer al operador.",
            features: [
                "Liberación mediante servomotor de alto torque",
                "Activación remota segura y encriptada",
                "Carcasa reforzada contra impactos tácticos",
                "Despliegue rápido en zonas de embudo"
            ],
            icon: "Siren",
            image_url: "drop-shock.png",
            
            themeColor: "red",
            ctaText: "Solicitar Cotización",
            exclusive: false,
            isActive: true,
            category_id: catDefensa.id_category // Asignado a Seguridad Pública
        },
        {
            name: "ZATA Polígono deportivo",
            description: "Plataforma de simulación adaptada para competidores de tiro dinámico e IPSC.",
            summary: "Entrenamiento de alta velocidad para competidores deportivos.",
            slogan: "Milésimas de segundo que definen campeonatos.",
            shortDescription: "Plataforma en desarrollo enfocada en la velocidad, transiciones y métricas exactas requeridas para el tiro deportivo competitivo.",
            detailedDescription: "Próximamente. Una versión optimizada para el tirador deportivo. ZATA Sport Pro elimina los módulos de reacción táctica hostil y se centra en la mecánica pura: diseño de 'stages' de competición, medición de Hit-Factor, tiempos de desenfunde (draw) y transiciones entre múltiples objetivos metálicos y de cartón estandarizados.",
            features: [
                "Módulos específicos de IPSC y USPSA",
                "Medición precisa de Splits y tiempos de reacción",
                "Armamento deportivo compatible"
            ],
            icon: "Timer", // Ícono más enfocado al deporte/tiempo
            image_url: "poligono-mk3D.png",
            
            themeColor: "red",
            ctaText: "Solicitar Cotización",
            exclusive: false,
            isActive: true,
            category_id: catDeporte.id_category // Asignado a Deporte
        },
        {
            name: "ZATA Sentinel",
            description: "Plataforma robótica terrestre de patrullaje autónomo, apoyo táctico urbano y respuesta remota no letal.",
            summary: "Vehículo autónomo con telemetría en tiempo real para seguridad pública, control de multitudes y protección de recintos.", // Max 150 chars
            slogan: "Patrullaje inteligente. Respuesta inmediata. Riesgo operativo cero.", // Max 100 chars
            shortDescription: "Vehículo terrestre no tripulado de doble propósito: defensa de infraestructuras y apoyo a fuerzas del orden. Cuenta con mapeo de rutas, evasión de obstáculos y estación de control para disuasión a distancia.",
            detailedDescription: "El ZATA Sentinel redefine la seguridad pública y la defensa perimetral. Esta plataforma robótica combina navegación autónoma mediante mapeo de rutas y evasión de obstáculos con una interfaz de control táctico remoto. Diseñado tanto para el patrullaje de infraestructuras críticas como para el apoyo en entornos urbanos y control de multitudes. Transmite video HD y telemetría en tiempo real al centro de mando. Ante una alteración del orden público o una brecha de seguridad, el operador puede tomar el control manual instantáneo. Su chasis modular está artillado con sistemas de contención remota (granadas sonoras Drop-Shock y efectores no letales), permitiendo a las fuerzas del orden dispersar amenazas y asegurar áreas sin exponer a los oficiales a fuego cruzado o agresiones físicas directas.",
            features: [
                "Doble propósito: Seguridad Pública urbana y Defensa Perimetral",
                "Mapeo de rutas autónomo con sensores de evasión de obstáculos",
                "Transmisión de video HD y telemetría al centro de mando central",
                "Módulo de respuesta táctica: Granadas sonoras y contención no letal",
                "Transición instantánea de patrulla autónoma a control remoto (RC)",
                "Protección total del oficial en zonas de alto riesgo o disturbios"
            ],
            icon: "Car", // Cambiado a ShieldAlert para dar un tono más de "Seguridad Pública"
            image_url: "zatank.png", 
            themeColor: "green", 
            ctaText: "Solicitar Cotización", 
            exclusive: false, 
            isActive: true,
            category_id: catSeguridadPublica.id_category
        },
        {
            name: "ZATA Polígono Civil",
            description: "Simulador enfocado en los fundamentos de legítima defensa y protección del hogar.",
            summary: "Fundamentos de defensa y manejo seguro para ciudadanos.",
            slogan: "Protege lo que más importa con criterio sólido.",
            shortDescription: "Sistema en desarrollo orientado a ciudadanos responsables, priorizando el manejo seguro de armas de fuego y la toma de decisiones en el hogar.",
            detailedDescription: "Próximamente. ZATA Civil Defense está diseñado para llevar el entrenamiento de polígono al siguiente nivel. Más allá de la precisión estática, este sistema introduce al ciudadano en escenarios de legítima defensa estandarizados, identificación de amenazas en situaciones de baja luminosidad y protocolos de seguridad en el entorno residencial.",
            features: [
                "Escenarios de protección del hogar (Home Defense)",
                "Ejercicios de identificación positiva de amenazas",
                "Entorno de polígono virtual estático clásico",
                "Módulos estrictos de seguridad y manejo"
            ],
            icon: "ShieldAlert", // Ícono enfocado a la protección civil/hogar
            image_url: "poligono-mk3C.png",
            
            themeColor: "zinc",
            ctaText: "Solicitar Cotización",
            exclusive: false,
            isActive: true,
            category_id: catCivil.id_category // Asignado a Civil
        },
        {
        name: "Sistema de Sensores 2026",
        description: "Kit de hardware avanzado diseñado para integrar feedback reactivo de fuego hostil en los polígonos virtuales ZATA.",
        summary: "Feedback sensorial reactivo para emular fuego hostil y entrenar la reacción del operador.", // Max 150 chars
        slogan: "Inmersión reactiva total: Reacciona ante el fuego enemigo.", // Max 100 chars
        shortDescription: "Hardware modular diseñado para conectar con los polígonos virtuales ZATA. Incluye un coordinador central y nodos sensores reactivos que emulan la experiencia de recibir 'fuego enemigo'.",
        detailedDescription: "El Sistema Coordinador y Sensores 2026 es el accesorio definitivo para llevar la inmersión institucional al máximo nivel operativo. Este kit modular de feedback reactivo (Reactive Feedback Kit) emula de manera realista el 'fuego hostil'. El coordinador central se sincroniza inalámbricamente con el motor del software del polígono virtual ZATA. Cuando una amenaza virtual en el escenario dispara, el coordinador activa instantáneamente los nodos sensores reactivos situados cerca o sobre el operador. Esto induce una respuesta de alerta sensorial, forzando al operador a utilizar cobertura, reaccionar y neutralizar la amenaza rápidamente.",
        features: [
            "Integración inalámbrica (Wireless) con polígonos ZATA",
            "Nodos sensores reactivos con feedback sensorial instantáneo",
            "Coordinador central con LED de estado e interfaz modular",
            "Emulación de 'fuego entrante' para escenarios de reacción",
            "Diseño táctico modular (Coordinator/Sensors 2026)",
            "Conexión inalámbrica de baja latencia"
        ],
        icon: "AlertTriangle", // Un ícono que sugiera alerta o feedback reactivo
        image_url: "sensores.png", // Nombre del archivo imagen_1.png que subas al backend
       
        themeColor: "red", // Usamos rojo para sugerir "feedback reactivo/peligro"
        ctaText: "Solicitar Cotización", // Max 50 chars
        exclusive: false, // Mantener público
        isActive: true,
        category_id: catSeguridadPublica.id_category // Asignado a Seguridad Pública (ej. Fuerzas de Seguridad)
    },
    {
        name: "Cassette Electrónico de Entrenamiento",
        description: "Cassette de entrenamiento modular, reutilizable y electrónico diseñado para dispositivos BolaWrap, totalmente integrado con los polígonos virtuales ZATA.",
        summary: "Cassette electrónico reutilizable y recargable compatible con BolaWrap.", // Max 150 chars
        slogan: "Entrenamiento BolaWrap sin límites: Reutilizable, recargable, inmersivo.", // Max 100 chars
        shortDescription: "Elimina el costo operativo de los cassettes desechables. Este dispositivo recargable simula la mecánica, el 'disparo' y la respuesta en el software del polígono virtual, permitiendo repeticiones tácticas infinitas de contención remota.",
        detailedDescription: "El Cassette Electrónico de Entrenamiento ZATA revoluciona la instrucción con dispositivos de contención remota BolaWrap. Diseñado con el form factor trapezoidal idéntico al operativo, se inserta perfectamente en el lanzador. Incorpora electrónica avanzada y un puerto USB-C para recarga rápida de batería y actualizaciones de firmware. Claramente marcado con el texto 'TRAINING' para máxima seguridad operativa, este cassette se sincroniza inalámbricamente de forma nativa con los polígonos virtuales ZATA. Permite a los instructores y operadores ensayar escenarios de contención remota sin costo por disparo, detectando el momento exacto de la 'activación' para análisis post-acción preciso de la precisión y el tiempo de despliegue en la simulación.",
        features: [
            "Reutilizable: Repeticiones infinitas con costo operativo cero",
            "Form Factor idéntico para dispositivos BolaWrap estándar",
            "Integración inalámbrica nativa con polígonos virtuales ZATA",
            "Puerto USB-C para recarga rápida y conexión de datos",
            "Marcado claro 'TRAINING' grabado para seguridad táctica",
            "Análisis detallado de precisión y timing en el software",
            "Mecánica de 'disparo' realista para memoria muscular"
        ],
        icon: "Box", // Ícono que sugiere un cassette o accesorio modular
        image_url: "bolawrap.png", // Nombre del archivo image_2.png que subas al backend
        
        themeColor: "zinc", // Usamos Zinc para un accesorio/herramienta de entrenamiento
        ctaText: "Solicitar Cotización", // Max 50 chars
        exclusive: false, // Mantener público
        isActive: true,
        category_id: catSeguridadPublica.id_category // Asignado a Seguridad Pública (ej. Fuerzas de Seguridad)
    },
    ];

    for (const prod of productosReales) {
        await prisma.product.create({
            data: prod
        });
    }

    console.log("¡Categorías y Sistemas tácticos inyectados correctamente!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });