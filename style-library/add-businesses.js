const fs = require('fs');
const path = require('path');
const data = require('./styles-complete.json');

const businessMap = {
  S01: { businesses: ["SaaS", "Fintech", "Startup", "Consultoría B2B", "Tech"], category: "minimalist" },
  S02: { businesses: ["Moda", "Arquitectura", "Fotografía", "Arte", "Editorial"], category: "minimalist" },
  S03: { businesses: ["Arte", "Diseño", "Museo", "Agencia creativa", "Galería"], category: "geometric" },
  S04: { businesses: ["Corporativo", "Consultoría", "Gobierno", "Ingeniería", "Legal"], category: "minimalist" },
  S05: { businesses: ["Agencia creativa", "Arte", "Moda alternativa", "Música", "Estudio diseño"], category: "bold" },
  S06: { businesses: ["Gaming", "Tech", "VR/AR", "Música electrónica", "Crypto"], category: "futuristic" },
  S07: { businesses: ["Entretenimiento", "Música", "Arcade", "Eventos", "Festival"], category: "retro" },
  S08: { businesses: ["Café", "Cervecería artesanal", "Barbería", "Vintage shop", "Panadería"], category: "retro" },
  S09: { businesses: ["Kids", "Juguetes", "Eventos", "Startup creativa", "Snacks"], category: "bold" },
  S10: { businesses: ["Joyería", "Moda lujo", "Hotel boutique", "Spa premium", "Perfumería"], category: "editorial" },
  S11: { businesses: ["Spa", "Yoga", "Té", "Meditación", "Arquitectura minimalista"], category: "zen" },
  S12: { businesses: ["Eco-friendly", "Alimentos orgánicos", "Cosmética natural", "Wellness", "Herbolario"], category: "organic" },
  S13: { businesses: ["App", "SaaS", "Productividad", "Tech", "Plataforma digital"], category: "material" },
  S14: { businesses: ["Fintech", "Crypto", "App premium", "SaaS moderno", "Banca digital"], category: "material" },
  S15: { businesses: ["Smart home", "Wearables", "Wellness app", "IoT", "Domótica"], category: "material" },
  S16: { businesses: ["Cybersecurity", "DevTools", "Hosting", "Tech hardcore", "Infraestructura"], category: "dark" },
  S17: { businesses: ["Arquitectura", "Diseño industrial", "Museo", "Agencia", "Estudio"], category: "geometric" },
  S18: { businesses: ["Indie games", "Arcade bar", "Retro shop", "Gaming casual", "Nostalgia"], category: "retro" },
  S19: { businesses: ["SaaS", "Fintech", "B2B", "Consultoría", "Plataforma"], category: "minimalist" },
  S20: { businesses: ["Crypto", "AI startup", "Fintech", "Tech premium", "Metaverse"], category: "futuristic" },
  S21: { businesses: ["Kids app", "Educación infantil", "Juegos casuales", "Toys", "Familia"], category: "3d" },
  S22: { businesses: ["Fintech", "Crypto", "Luxury tech", "Entertainment", "Streaming"], category: "dark" },
  S23: { businesses: ["Educación", "Creatividad", "Kids", "Artesanía", "Workshop"], category: "artistic" },
  S24: { businesses: ["Estudio diseño", "Arquitectura", "Moda", "Joyería minimalista", "Portfolio"], category: "minimalist" },
  S25: { businesses: ["Papelería", "Crafts", "Editorial", "Invitaciones", "Scrapbooking"], category: "artistic" },
  S26: { businesses: ["SaaS", "App", "Startup", "Educación", "Productividad"], category: "minimalist" },
  S27: { businesses: ["Moda Gen-Z", "Música", "Beauty", "Lifestyle", "Streetwear"], category: "retro" },
  S28: { businesses: ["Energía renovable", "Eco-tech", "Sustainability", "Green startup", "Agricultura"], category: "futuristic" },
  S29: { businesses: ["Hotel boutique", "Joyería", "Bar cocktail", "Eventos premium", "Casino"], category: "artistic" },
  S30: { businesses: ["Construcción", "Manufactura", "Logística", "Coworking", "Almacén"], category: "bold" },
  S31: { businesses: ["Apps clásicas", "Música", "Libros", "Herramientas", "Podcasts"], category: "retro" },
  S32: { businesses: ["DevTools", "Indie games", "Tech retro", "Nostalgia", "Hacker culture"], category: "retro" },
  S33: { businesses: ["Tech premium", "Automotive", "AI", "Productos premium", "Robotics"], category: "futuristic" },
  S34: { businesses: ["Beauty", "Moda", "Eventos", "Tech premium", "Cosmética"], category: "futuristic" },
  S35: { businesses: ["Ingeniería", "Arquitectura", "Manufactura", "Tech", "Educación técnica"], category: "themed" },
  S36: { businesses: ["Educación", "Café", "Restaurante casual", "Clases", "Tutoría"], category: "themed" },
  S37: { businesses: ["Noticias", "Editorial", "Periodismo", "Blog", "Documentales"], category: "editorial" },
  S38: { businesses: ["Moda", "Beauty", "Lifestyle premium", "Celebridades", "Revistas"], category: "editorial" },
  S39: { businesses: ["Entretenimiento", "Gaming", "Kids", "Snacks", "Animación"], category: "artistic" },
  S40: { businesses: ["Viajes", "Turismo", "Hotel boutique", "Agencia viajes", "Experiencias"], category: "retro" },
  S41: { businesses: ["Fotografía", "Eventos", "Wedding", "Memories", "Galería"], category: "retro" },
  S42: { businesses: ["Eventos", "Conciertos", "Cine", "Transporte", "Festivales"], category: "themed" },
  S43: { businesses: ["Gaming", "VR/AR", "Tech", "3D art", "Metaverse"], category: "3d" },
  S44: { businesses: ["Tech", "SaaS", "Infografías", "Arquitectura", "Inmobiliaria"], category: "3d" },
  S45: { businesses: ["Gaming", "Kids", "NFT", "Metaverse", "Educación lúdica"], category: "3d" },
  S46: { businesses: ["Agencia creativa", "Startup", "Eventos", "Moda joven", "Festival"], category: "bold" },
  S47: { businesses: ["Arquitectura", "Arte contemporáneo", "Museo", "Galería", "Escultura"], category: "3d" },
  S48: { businesses: ["Beauty", "Tech premium", "Cosmética", "Agua/Bebidas", "Skincare"], category: "3d" },
  S49: { businesses: ["Wedding", "Floristería", "Arte", "Invitaciones", "Jardín"], category: "artistic" },
  S50: { businesses: ["Arte", "Moda alternativa", "Revistas", "Música", "Collage art"], category: "artistic" },
  S51: { businesses: ["Arquitectura", "Artesanía", "Diseño", "Consultoría personal", "Portfolio"], category: "artistic" },
  S52: { businesses: ["Entretenimiento", "Snacks", "Streetwear", "Arte", "Publicidad"], category: "artistic" },
  S53: { businesses: ["Streetwear", "Skate", "Hip-hop", "Urban culture", "Graffiti art"], category: "bold" },
  S54: { businesses: ["Floristería", "Joyería artesanal", "Spa", "Perfumería", "Chocolatería"], category: "artistic" },
  S55: { businesses: ["Seafood", "Acuario", "Surf", "Coastal living", "Buceo"], category: "themed" },
  S56: { businesses: ["Eco-lodge", "Outdoor", "Camping", "Productos naturales", "Cabañas"], category: "themed" },
  S57: { businesses: ["Resort desierto", "Café árabe", "Moda bohemia", "Especias", "Artesanía"], category: "themed" },
  S58: { businesses: ["Skincare", "Agua premium", "Nordic style", "Limpieza", "Criogenia"], category: "themed" },
  S59: { businesses: ["Eco-tourism", "Botanical", "Tropical bar", "Plantas", "Aventura"], category: "themed" },
  S60: { businesses: ["Gaming intenso", "Fitness extremo", "BBQ", "Energía", "Deportes extremos"], category: "themed" },
  S61: { businesses: ["Marroquinería", "Automotive", "Gentleman club", "Whisky", "Cigarros"], category: "material" },
  S62: { businesses: ["Jeans", "Workwear", "Americana", "Casual fashion", "Western"], category: "material" },
  S63: { businesses: ["Electrodomésticos", "Herramientas", "Automotive", "Appliances", "Maquinaria"], category: "material" },
  S64: { businesses: ["Automotive", "Cycling", "Sports premium", "Tech gadgets", "Racing"], category: "material" },
  S65: { businesses: ["Iglesias", "Monumentos", "Heritage", "Arte sacro", "Vitrales"], category: "artistic" },
  S66: { businesses: ["Winter fashion", "Home decor", "Handmade", "Cozy café", "Tejidos"], category: "material" },
  S67: { businesses: ["Biotech", "Healthtech", "Medical AI", "Genética", "Laboratorio"], category: "futuristic" },
  S68: { businesses: ["Bar temático", "Escape room", "Joyería steampunk", "Games", "Cosplay"], category: "retro" },
  S69: { businesses: ["Sci-fi entertainment", "VR experiences", "Gaming", "Escape room", "Cine"], category: "futuristic" },
  S70: { businesses: ["RPG games", "Fantasy books", "Medieval events", "Tabletop", "LARP"], category: "themed" },
  S71: { businesses: ["Survival games", "Outdoor gear", "Industrial music", "Airsoft", "Militar"], category: "themed" },
  S72: { businesses: ["Space tech", "Aerospace", "Sci-fi games", "Planetario", "Educación espacial"], category: "futuristic" },
  S73: { businesses: ["Galería arte", "Hotel boutique", "Wedding", "Jardines", "Vino"], category: "artistic" },
  S74: { businesses: ["Galería arte", "Museo moderno", "Arquitectura", "Diseño", "Academia"], category: "artistic" },
  S75: { businesses: ["Arte", "Experiencias inmersivas", "Perfumería artística", "Teatro", "Cine arte"], category: "artistic" },
  S76: { businesses: ["Educación clásica", "Libros", "Museo", "Antigüedades", "Academia"], category: "artistic" },
  S77: { businesses: ["Restaurante japonés", "Arte asiático", "Té", "Cultura japonesa", "Cerámica"], category: "artistic" },
  S78: { businesses: ["Moda gótica", "Música metal", "Tattoo studio", "Escape rooms", "Horror"], category: "dark" },
  S79: { businesses: ["Corporativo", "Banca", "Seguros", "Consultoría B2B", "Legal"], category: "minimalist" },
  S80: { businesses: ["SaaS", "Startup", "Fintech", "Productividad", "Tech"], category: "minimalist" },
  S81: { businesses: ["Enterprise software", "Analytics", "B2B data", "Finanzas", "Gobierno"], category: "dark" },
  S82: { businesses: ["Fintech", "Banca digital", "Inversiones", "Crypto", "Seguros"], category: "minimalist" },
  S83: { businesses: ["Clínica", "Telemedicina", "Farmacia", "Wellness", "Dental"], category: "minimalist" },
  S84: { businesses: ["Eco-products", "Sustainability", "Organic food", "Green energy", "Reciclaje"], category: "organic" },
  S85: { businesses: ["Kids apps", "Juguetes", "Educación infantil", "Parques", "Animación"], category: "bold" },
  S86: { businesses: ["Esports", "Gaming gear", "Streaming", "PC gaming", "Torneos"], category: "dark" },
  S87: { businesses: ["Joyería", "Luxury brands", "Vinos premium", "Private banking", "Relojería"], category: "dark" },
  S88: { businesses: ["Tech premium", "Automotive luxury", "Skincare", "Appliances", "Electrónica"], category: "minimalist" },
  S89: { businesses: ["Lifestyle brand", "Home decor", "Slow living", "Artesanía", "Café specialty"], category: "minimalist" },
  S90: { businesses: ["Agencia creativa", "Arte moderno", "Moda experimental", "Festival", "Galería"], category: "bold" },
  S91: { businesses: ["Ebooks", "News", "Reading apps", "Documentación", "Blog minimalista"], category: "minimalist" },
  S92: { businesses: ["Apps premium", "Streaming", "Photography", "Video", "Cine"], category: "dark" },
  S93: { businesses: ["DevTools vintage", "Hacker culture", "Retro tech", "Terminal", "CLI tools"], category: "retro" },
  S94: { businesses: ["DevTools", "Coding platforms", "Tech education", "IDE", "API docs"], category: "dark" },
  S95: { businesses: ["Analytics", "BI tools", "Fintech", "Monitoring", "Data science"], category: "minimalist" },
  S96: { businesses: ["VR/AR", "Gaming", "Drones", "Military tech", "Simulación"], category: "futuristic" },
  S97: { businesses: ["SaaS premium", "Fintech", "Lifestyle apps", "Banking", "Portfolio"], category: "material" },
  S98: { businesses: ["Productivity apps", "Enterprise software", "OS apps", "Microsoft ecosystem"], category: "material" },
  S99: { businesses: ["Android apps", "Lifestyle", "Personal productivity", "Wellness", "Social"], category: "material" },
  S100: { businesses: ["VR/AR", "Metaverse", "Tech showcase", "Experiential", "Innovación"], category: "futuristic" }
};

const categoryLabels = {
  minimalist: "Minimalista", bold: "Bold/Audaz", retro: "Retro", futuristic: "Futurista",
  organic: "Orgánico", geometric: "Geométrico", artistic: "Artístico", material: "Material/Textura",
  dark: "Dark/Oscuro", "3d": "3D", editorial: "Editorial", themed: "Temático", zen: "Zen"
};

// Enrich data
for (const [id, enrichment] of Object.entries(businessMap)) {
  if (data[id]) {
    data[id].businesses = enrichment.businesses;
    data[id].category = enrichment.category;
    data[id].categoryLabel = categoryLabels[enrichment.category] || enrichment.category;
  }
}

fs.writeFileSync(
  path.join(__dirname, 'styles-complete.json'),
  JSON.stringify(data, null, 2)
);

// Create CSV for Google Sheets
let csv = 'ID,Nombre,Categoría,Negocios,Paleta,Tipografía,Radius,Shadow,Motion,Dos,Donts,URL Editor,URL Preview\n';
for (const s of Object.values(data)) {
  const row = [
    s.id,
    `"${s.name}"`,
    `"${s.categoryLabel || ''}"`,
    `"${(s.businesses || []).join(', ')}"`,
    `"${s.styleDNA.palette.replace(/"/g, '""')}"`,
    `"${s.styleDNA.typo.replace(/"/g, '""')}"`,
    `"${s.styleDNA.radius.replace(/"/g, '""')}"`,
    `"${s.styleDNA.shadow.replace(/"/g, '""')}"`,
    `"${s.styleDNA.motion.replace(/"/g, '""')}"`,
    `"${s.dos.join(' | ').replace(/"/g, '""')}"`,
    `"${s.donts.join(' | ').replace(/"/g, '""')}"`,
    `https://styleprompt.zeabur.app/pro/${s.id}`,
    `https://styleprompt.zeabur.app/styles/pro/${s.id}`
  ];
  csv += row.join(',') + '\n';
}

fs.writeFileSync(path.join(__dirname, 'styles-catalog.csv'), csv);
console.log('Updated styles-complete.json with businesses + categories');
console.log('Created styles-catalog.csv for Google Sheets');
