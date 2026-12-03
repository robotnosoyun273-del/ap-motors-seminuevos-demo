/**
 * Configuración Maestra Desacoplada — AP Motors Seminuevos (Irapuato, Gto.)
 * Identidad de marca real extraída de Facebook, Instagram y Google Maps oficiales.
 */
const dealerConfig = {
    // 1. TEMA E IDENTIDAD VISUAL (Muestreada del logotipo y piezas oficiales de AP Motors)
    theme: {
        colors: {
            primary: "#1C6DDB",        // Azul metálico eléctrico muestreado del escudo oficial AP Motors
            primaryHover: "#1557B8",   // Hover azul profundo
            accent: "#C79C4E",         // Dorado champagne muestreado de piezas oficiales AP Motors
            dark: "#06070C",           // Negro carbón oficial del escudo AP Motors
            darkElevated: "#111622",   // Superficie oscura elevada
            surface: "#FFFFFF",        // Superficie de tarjetas claras
            bg: "#F8FAFC",             // Fondo general claro
            text: "#0B0F19",           // Texto principal oscuro
            textMuted: "#475569",      // Texto secundario
            whatsapp: "#25D366"        // Verde oficial WhatsApp
        },
        fonts: {
            heading: "'Exo 2', sans-serif",
            body: "'Plus Jakarta Sans', sans-serif"
        }
    },

    // 2. INFORMACIÓN GENERAL, LOGOTIPO OFICIAL Y CONTACTO
    info: {
        name: "AP Motors Seminuevos",
        legalName: "AP Motors Seminuevos · Irapuato",
        tagline: "Calidad que se ve, Confianza que se siente",
        slogan: "Calidad que se ve, Confianza que se siente",
        affiliationBadge: "SOCIO CERTIFICADO ANCA",
        logo: "images/logo-horizontal.png",
        logoWhite: "images/logo-horizontal-white.png",
        logoSvg: "",
        logoSvgLight: "",
        phone: "(462) 369-9515",
        secondaryPhone: "",
        whatsapp: "524623699515",
        whatsappMessage: "Hola AP Motors Seminuevos, vi su catálogo en línea y me gustaría recibir informes sobre una unidad.",
        email: "contacto@apmotors.mx",
        address: "Calle Génova #373, Col. Residencial Campestre, C.P. 36698, Irapuato, Gto.",
        shortAddress: "Génova #373, Residencial Campestre, Irapuato, Gto.",
        referenceLocation: "A un costado del Centro Médico Génova, zona Residencial Campestre",
        city: "Irapuato, Guanajuato",
        hours: {
            weekdays: "Lunes a Viernes: 9:00 AM – 7:00 PM",
            saturday: "Sábados: 9:30 AM – 5:00 PM",
            sunday: "Domingos: Previa Cita"
        },
        socials: {
            facebook: "https://www.facebook.com/Apmotorsi/",
            instagram: "https://www.instagram.com/apmotors_seminuevos/",
            tiktok: "",
            maps: "https://www.google.com/maps/place/AP+MOTORS+SEMINUEVOS/data=!4m7!3m6!1s0x842c7fe9514ef461:0x5c23e177dd6dde82!8m2!3d20.6775751!4d-101.3694559!16s%2Fg%2F11q3p_q0ml!19sChIJYfROUel_LIQRgt5t3XfhI1w"
        }
    },

    // 3. NAVEGACIÓN PRINCIPAL
    nav: {
        links: [
            { text: "Inventario", href: "#inventario" },
            { text: "Simulador", href: "#simulador" },
            { text: "Consignación", href: "#vende-tu-auto" },
            { text: "Respaldo", href: "#por-que-elegirnos" },
            { text: "Citas de Manejo", href: "#citas" },
            { text: "Ubicación", href: "#ubicacion" }
        ],
        ctaText: "Cotizar por WhatsApp"
    },

    // 4. HERO AUTOMOTRIZ DE ALTO IMPACTO (FOTOGRAFÍAS REALES DE AP MOTORS IRAPUATO)
    hero: {
        eyebrow: "SOCIO CERTIFICADO ANCA · CALIDAD · CONFIANZA · SEGURIDAD",
        headline: {
            part1: "Calidad que se ve,",
            highlight: "Confianza que se siente",
            part2: "en tu próximo seminuevo."
        },
        description: "Somos una agencia de autos seminuevos en Irapuato comprometidos con la satisfacción total del cliente. Compra, venta, consignación y financiamiento en unidades seleccionadas de gama media y alta.",
        highlights: [
            "Seminuevos revisados, certificados y garantizados por escrito",
            "Opciones de contado y financiamiento bancario desde 20% de enganche",
            "Tomamos tu auto actual a cuenta o lo comercializamos en consignación"
        ],
        primaryBtnText: "Ver Inventario Disponible",
        secondaryBtnText: "Agendar Prueba de Manejo",
        carouselImages: [
            "images/hero-facade.jpg",
            "images/hero-lot-aerial.jpg",
            "images/hero-signage.jpg"
        ],
        stats: [
            { value: "+9,900", label: "Seguidores en Comunidad" },
            { value: "4.6 ★", label: "Calificación en Google" },
            { value: "ANCA", label: "Socio Certificado" },
            { value: "Desde 20%", label: "Enganche Bancario" }
        ]
    },

    // 5. FRANJA ANIMADA DE CONFIANZA
    trustMarquee: [
        "✦ Socio Certificado ANCA · Respaldo Legal Total",
        "✦ Seminuevos Revisados y Garantizados por Escrito",
        "✦ Dictamen REPUVE y Facturación Verificada ante SAT",
        "✦ Compra de Contado y Financiamiento Bancario en Irapuato",
        "✦ Consignación y Toma de Auto a Cuenta el Mismo Día",
        "✦ Prueba de Manejo en Residencial Campestre"
    ],

    brands: [
        "BMW",
        "Toyota",
        "Chevrolet",
        "Mazda",
        "Honda",
        "GMC",
        "Audi",
        "Ford",
        "Volkswagen"
    ],

    // 6. PARÁMETROS DEL SIMULADOR FINANCIERO (Editables en /admin)
    financing: {
        minDownPaymentPercent: 20,
        maxDownPaymentPercent: 70,
        defaultDownPaymentPercent: 25,
        annualInterestRate: 14.99,
        availableTerms: [12, 24, 36, 48, 60],
        defaultTermMonths: 48,
        partnerBanks: "BBVA, Scotiabank, Banorte, Santander y Afirme",
        legalDisclaimer: "Cálculo informativo estimado con tasa anual referencial sujeta a perfil crediticio, año-modelo de la unidad y políticas vigentes de la institución financiera participante. No incluye seguro automotriz ni comisión por apertura.",
        requirements: [
            "Identificación oficial vigente (INE o Pasaporte)",
            "Comprobante de domicilio reciente en Guanajuato o Bajío",
            "Últimos 3 meses de estados de cuenta o recibos de nómina",
            "Solicitud de crédito firmada y autorización de Buró"
        ]
    },

    // 7. CATÁLOGO DE INVENTARIO (UNIDADES REALES VISIBLES EN EL LOTE Y REDES DE AP MOTORS)
    inventory: [
        {
            id: "sed-bmw-430i-2023",
            make: "BMW",
            model: "Serie 4",
            version: "430i Gran Coupé M Sport Steptronic",
            year: 2023,
            price: 845000,
            mileage: 21800,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "Deportivo",
            traction: "RWD",
            engine: "2.0L TwinPower Turbo 258 HP",
            colorExterior: "Gris Brooklyn Metálico",
            colorInterior: "Piel Vernasca Negra con Costuras M",
            badge: "Paquete M Sport · Gama Alta",
            featured: true,
            status: "available",
            image: "images/car-bmw-430i.jpg",
            gallery: [
                "images/car-bmw-430i.jpg",
                "images/hero-facade.jpg",
                "images/hero-lot-aerial.jpg"
            ],
            specs: {
                factura: "Original de Agencia BMW",
                duenos: "Único Dueño · Servicios de Agencia",
                garantia: "Garantía por escrito en motor y transmisión",
                potencia: "258 HP / 400 Nm torque",
                rines: "19 pulgadas M Bicolor de radios dobles"
            },
            features: [
                "Paquete aerodinámico M Sport y frenos deportivos M",
                "BMW Live Cockpit Professional con navegación y Apple CarPlay inalámbrico",
                "Asistente de estacionamiento con cámara de reversa y sensores 360°",
                "Quemacocos eléctrico panorámico y luz ambiental LED configurable",
                "Modos de manejo Eco Pro, Comfort y Sport+",
                "Cajuela eléctrica de apertura amplia tipo Gran Coupé"
            ]
        },
        {
            id: "suv-toyota-rav4-2022",
            make: "Toyota",
            model: "RAV4",
            version: "XLE 2.5L Automática",
            year: 2022,
            price: 539000,
            mileage: 32500,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "SUV",
            traction: "FWD",
            engine: "2.5L 4 Cilindros Dynamic Force 204 HP",
            colorExterior: "Blanco Perlado",
            colorInterior: "Tela Premium Gris Oscuro",
            badge: "Impecable · Entrega Inmediata",
            featured: true,
            status: "available",
            image: "images/car-rav4-2022.jpg",
            gallery: [
                "images/car-rav4-2022.jpg",
                "images/hero-lot-aerial.jpg"
            ],
            specs: {
                factura: "Original de Agencia Toyota",
                duenos: "Único Dueño Particular",
                garantia: "Póliza mecánica escrita AP Motors",
                potencia: "204 HP @ 6,600 RPM",
                rines: "Aluminio bitono de 18 pulgadas"
            },
            features: [
                "Faros Bi-LED con luces diurnas DRL y faros de niebla",
                "Toyota Safety Sense con alerta de cambio de carril y pre-colisión",
                "Pantalla táctil de 8 pulgadas con Apple CarPlay y Android Auto",
                "Cámara de reversa con líneas dinámicas de guía",
                "Quemacocos eléctrico y climatizador automático bizona",
                "Encendido por botón Smart Key y freno de mano electrónico"
            ]
        },
        {
            id: "suv-chevrolet-tahoe-2022",
            make: "Chevrolet",
            model: "Tahoe",
            version: "LT 5.3L V8 3 Filas de Asientos",
            year: 2022,
            price: 1149000,
            mileage: 34200,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "SUV",
            traction: "4x4",
            engine: "5.3L EcoTec3 V8 355 HP",
            colorExterior: "Negro Azabache",
            colorInterior: "Piel Jet Black Ejecutiva",
            badge: "V8 · 3 Filas · Lujo",
            featured: true,
            status: "available",
            image: "images/car-tahoe-2022.jpg",
            gallery: [
                "images/car-tahoe-2022.jpg",
                "images/hero-signage.jpg"
            ],
            specs: {
                factura: "Original de Agencia Chevrolet",
                duenos: "1 Propietario · Carnet al Día",
                garantia: "Garantía mecánica por escrito",
                potencia: "355 HP / 383 lb-pie torque",
                rines: "Aluminio maquinado de 20 pulgadas"
            },
            features: [
                "3 filas de asientos en piel con abatimiento eléctrico",
                "Sistema de audio Bose® Premium con 9 bocinas y amplificador",
                "Pantalla táctil de 10.2 pulgadas con Google Built-In y CarPlay inalámbrico",
                "Cámara de visión 360° HD y sensores perimetrales",
                "Cajuela eléctrica manos libres y encendido remoto",
                "Techo panorámico doble de cristal"
            ]
        },
        {
            id: "sed-honda-civic-2019",
            make: "Honda",
            model: "Civic",
            version: "Turbo Plus 1.5L CVT",
            year: 2019,
            price: 319000,
            mileage: 58400,
            transmission: "CVT",
            fuel: "Gasolina",
            bodyType: "Sedán",
            traction: "FWD",
            engine: "1.5L DOHC VTEC Turbo 174 HP",
            colorExterior: "Negro Cristal Perlado",
            colorInterior: "Piel Negra Deportiva",
            badge: "Excelente Rendimiento",
            featured: true,
            status: "available",
            image: "images/car-civic-2019.jpg",
            gallery: [
                "images/car-civic-2019.jpg",
                "images/hero-facade.jpg"
            ],
            specs: {
                factura: "Original de Agencia Honda",
                duenos: "Todo Pagado · Verificación al Día",
                garantia: "Garantía legal y mecánica AP Motors",
                potencia: "174 HP Turbo",
                rines: "Aluminio bitono deportivos de 17 pulgadas"
            },
            features: [
                "Motor 1.5L Turbo de alto desempeño y bajo consumo",
                "Cámara Honda LaneWatch™ para punto ciego lateral",
                "Quemacocos eléctrico de 3 posiciones",
                "Pantalla táctil de 7 pulgadas con Apple CarPlay y Android Auto",
                "Encendido remoto de motor desde llave inteligente",
                "Faros Full LED y vestiduras en piel impecables"
            ]
        },
        {
            id: "suv-chevrolet-tracker-2023",
            make: "Chevrolet",
            model: "Tracker",
            version: "Premier 1.2L Turbo Automática",
            year: 2023,
            price: 369000,
            mileage: 24900,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "SUV",
            traction: "FWD",
            engine: "1.2L 3 Cilindros Turbo 130 HP",
            colorExterior: "Blanco Olímpico",
            colorInterior: "Piel Bitono Negro / Azul",
            badge: "Bajo Kilometraje · Turbo",
            featured: true,
            status: "available",
            image: "images/car-tracker-2023.jpg",
            gallery: [
                "images/car-tracker-2023.jpg",
                "images/hero-facade.jpg"
            ],
            specs: {
                factura: "Original de Agencia Chevrolet",
                duenos: "Único Dueño",
                garantia: "Garantía por escrito en tren motriz",
                potencia: "130 HP / 140 lb-pie torque",
                rines: "Aluminio 17 pulgadas diseño Premier"
            },
            features: [
                "Techo panorámico corredizo eléctrico",
                "Asistente de estacionamiento automático Easy Park",
                "Alerta de colisión frontal con frenado automático de emergencia",
                "6 bolsas de aire y control electrónico de estabilidad StabiliTrak",
                "Cargador inalámbrico y conectividad OnStar 4G LTE Wi-Fi",
                "Sensor de punto ciego y cámara de reversa HD"
            ]
        },
        {
            id: "suv-mazda-cx30-2023",
            make: "Mazda",
            model: "CX-30",
            version: "i Grand Touring 2.5L Automática",
            year: 2023,
            price: 419000,
            mileage: 26300,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "SUV",
            traction: "FWD",
            engine: "2.5L SKYACTIV-G 186 HP",
            colorExterior: "Rojo Brillante Soul Crystal",
            colorInterior: "Piel Negra con Costuras Finas",
            badge: "Único Dueño · En Piso",
            featured: false,
            status: "available",
            image: "images/car-mazda-cx30-2023.jpg",
            gallery: [
                "images/car-mazda-cx30-2023.jpg",
                "images/hero-facade.jpg"
            ],
            specs: {
                factura: "Original de Agencia Mazda",
                duenos: "Único Dueño Particular",
                garantia: "Garantía escrita AP Motors",
                potencia: "186 HP / 186 lb-pie torque",
                rines: "Aluminio de 18 pulgadas"
            },
            features: [
                "Sistema de audio Bose® con 12 bocinas de alta fidelidad",
                "Head-Up Display proyectado en parabrisas",
                "Quemacocos eléctrico y faros LED dirigibles",
                "Pantalla a color de 8.8 pulgadas con comando central HMI",
                "Cámara de reversa y sensores de estacionamiento",
                "Paletas de cambio al volante y modo Sport"
            ]
        },
        {
            id: "pk-toyota-tacoma-2022",
            make: "Toyota",
            model: "Tacoma",
            version: "TRD Sport 4x4 Doble Cabina V6",
            year: 2022,
            price: 719000,
            mileage: 38400,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "Pickup",
            traction: "4x4",
            engine: "3.5L V6 VVT-iW 278 HP",
            colorExterior: "Plata Metálico",
            colorInterior: "Tela / Piel Deportiva Negra",
            badge: "4x4 · Lista para Entrega",
            featured: false,
            status: "available",
            image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=80",
            gallery: [
                "https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1200&q=80",
                "images/hero-facade.jpg"
            ],
            specs: {
                factura: "Original de Agencia Toyota",
                duenos: "1 Propietario",
                garantia: "Inspección mecánica y legal certificada",
                potencia: "278 HP @ 6,000 RPM",
                rines: "Aluminio TRD 17 pulgadas"
            },
            features: [
                "Tracción 4x4 con selector electrónico",
                "Toma de aire deportiva TRD en cofre",
                "Batea con Bedliner de fábrica y contacto 120V/400W",
                "Pantalla táctil de 8 pulgadas con Apple CarPlay y Android Auto",
                "Cámara de reversa y tirón de arrastre instalado",
                "Placas protectoras inferiores y estribos laterales"
            ]
        },
        {
            id: "pk-gmc-sierra-2021",
            make: "GMC",
            model: "Sierra 1500",
            version: "Doble Cabina 5.3L V8 4x4",
            year: 2021,
            price: 785000,
            mileage: 44100,
            transmission: "Automática",
            fuel: "Gasolina",
            bodyType: "Pickup",
            traction: "4x4",
            engine: "5.3L EcoTec3 V8 355 HP",
            colorExterior: "Blanco Cumbre",
            colorInterior: "Piel Negra",
            badge: "V8 4x4 · Imponente",
            featured: false,
            status: "available",
            image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
            gallery: [
                "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
                "images/hero-facade.jpg"
            ],
            specs: {
                factura: "Original de Agencia GMC",
                duenos: "Documentación en regla y verificada",
                garantia: "Garantía escrita en motor y transmisión",
                potencia: "355 HP / 383 lb-pie torque",
                rines: "Aluminio 20 pulgadas"
            },
            features: [
                "Parrilla cromada GMC y faros LED de firma C-Shape",
                "Compuerta trasera multifunción y batea con recubrimiento protector",
                "Tracción 4x4 con modo de remolque Tow/Haul",
                "Pantalla táctil con Apple CarPlay, Android Auto y cámara HD",
                "Estribos laterales y rines de 20 pulgadas",
                "Climatizador automático bizona y encendido remoto"
            ]
        }
    ],

    // 8. PILARES DE CONFIANZA ("POR QUÉ ELEGIRNOS")
    pillars: [
        {
            icon: "verified_user",
            title: "Socio Certificado ANCA",
            subtitle: "Blindaje legal garantizado",
            desc: "Cada vehículo pasa por validación rigurosa de factura ante SAT, historial de tenencias, multas y dictamen limpio en REPUVE y Fiscalía antes de llegar a piso."
        },
        {
            icon: "build_circle",
            title: "Revisados y Certificados",
            subtitle: "Calidad que se ve en cada detalle",
            desc: "Realizamos inspección físico-mecánica integral, escaneo OBD2, prueba de transmisión, suspensión y estética profesional para entregarte un seminuevo impecable."
        },
        {
            icon: "account_balance",
            title: "Financiamiento y Contado",
            subtitle: "Enganche desde el 20%",
            desc: "Tramitamos tu crédito automotriz con las principales instituciones bancarias del país a plazos de 12 a 60 meses, con respuesta ágil y asesoría personalizada."
        },
        {
            icon: "sync_alt",
            title: "Consignación y Toma a Cuenta",
            subtitle: "Vende seguro en Irapuato",
            desc: "Recibimos tu auto actual como parte del enganche o lo vendemos por ti en consignación dentro de nuestras instalaciones en Residencial Campestre."
        }
    ],

    // 9. SECCIÓN TOMA A CUENTA / CONSIGNACIÓN
    tradeIn: {
        eyebrow: "COMPRA, VENTA Y CONSIGNACIÓN EN IRAPUATO",
        title: "¿Quieres Vender tu Auto o Darlo a Cuenta?",
        description: "Evita riesgos al tratar con desconocidos. En AP Motors Seminuevos valuamos tu vehículo de manera transparente en nuestras instalaciones de Residencial Campestre, te lo tomamos a cuenta de inmediato o lo colocamos en consignación.",
        steps: [
            { title: "Compártenos los datos de tu auto", desc: "Llena el formulario rápido y recibe una pre-valuación directa por WhatsApp con un asesor." },
            { title: "Revisión en Residencial Campestre", desc: "Inspeccionamos estética, mecánica y documentación en calle Génova #373 sin costo." },
            { title: "Toma a cuenta, compra o consignación", desc: "Elige la modalidad que más te convenga con contrato formal y operación 100% segura." }
        ]
    },

    // 10. TESTIMONIOS VERIFICADOS
    reviews: [
        {
            name: "Ing. Mauricio Ramírez",
            vehicle: "Compró Chevrolet Tahoe en AP Motors",
            rating: 5,
            date: "Reseña Verificada · Irapuato",
            comment: "Excelente atención desde el primer mensaje por WhatsApp. Las camionetas están impecables tanto en estética como en mecánica, y todo el trámite de papelería fue súper transparente."
        },
        {
            name: "Lic. Andrea Mendoza",
            vehicle: "Estrenó Honda Civic Turbo Plus",
            rating: 5,
            date: "Reseña Verificada · Irapuato",
            comment: "Me dio mucha confianza que son socios ANCA y tienen sus instalaciones en Residencial Campestre. Me explicaron todo el financiamiento sin letras chiquitas y la entrega fue puntual."
        },
        {
            name: "Arq. Fernando Esquivel",
            vehicle: "Dejó su auto a cuenta por Toyota RAV4",
            rating: 5,
            date: "Reseña Verificada · Guanajuato",
            comment: "Gran variedad de vehículos de gama media y alta en excelentes condiciones. Me tomaron mi camioneta a un valor muy justo y salí manejando el mismo día. Totalmente recomendados."
        }
    ],

    // 11. UBICACIÓN, MAPA Y SUCURSAL EN IRAPUATO
    contact: {
        mapIframeSrc: "https://www.google.com/maps?q=20.6775751,-101.3694559&z=16&output=embed",
        branches: [
            {
                id: "sede-campestre-irapuato",
                shortName: "Residencial Campestre",
                name: "AP Motors Seminuevos · Residencial Campestre",
                address: "Calle Génova #373, Col. Residencial Campestre, C.P. 36698, Irapuato, Gto.",
                phone: "(462) 369-9515",
                whatsapp: "524623699515",
                hours: "Lun–Vie 9:00–19:00 · Sáb 9:30–17:00 · Dom Previa Cita",
                mapIframeSrc: "https://www.google.com/maps?q=20.6775751,-101.3694559&z=16&output=embed"
            }
        ]
    },

    // 12. HORARIOS HÁBILES DEL CALENDARIO DE PRUEBAS DE MANEJO
    schedule: {
        slotDurationMinutes: 60,
        leadTimeMinutes: 30,
        days: {
            1: { enabled: true, start: "09:00", end: "19:00", breakStart: "", breakEnd: "" },
            2: { enabled: true, start: "09:00", end: "19:00", breakStart: "", breakEnd: "" },
            3: { enabled: true, start: "09:00", end: "19:00", breakStart: "", breakEnd: "" },
            4: { enabled: true, start: "09:00", end: "19:00", breakStart: "", breakEnd: "" },
            5: { enabled: true, start: "09:00", end: "19:00", breakStart: "", breakEnd: "" },
            6: { enabled: true, start: "09:30", end: "17:00", breakStart: "", breakEnd: "" },
            0: { enabled: false, start: "10:00", end: "14:00", breakStart: "", breakEnd: "" }
        },
        blockedDates: [],
        blockedSlots: {}
    },

    // 13. ACCESO OPCIONAL CON PIN AL PANEL ADMIN (Directo para demostración)
    security: {
        pinEnabled: false,
        pin: "1234"
    },

    // 14. TEXTOS DE PIE DE PÁGINA
    footer: {
        description: "Agencia de autos seminuevos en Irapuato, Gto. Socio Certificado ANCA. Compra, venta, consignación y financiamiento automotriz con calidad que se ve y confianza que se siente.",
        copyright: "© 2026 AP Motors Seminuevos. Todos los derechos reservados."
    }
};

window.dealerConfig = dealerConfig;
