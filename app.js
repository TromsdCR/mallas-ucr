/* =========================================================================
   1. PLANES PRECARGADOS (Respaldo si aún no existe planes/indice.json)
   ========================================================================= */
const DEFAULT_PLANS = [
  {
    id: "aduanas-ucr-plan1",
    careerCode: "330212",
    version: "Plan 1",
    status: "vigente",
    updatedAt: "2020-07-22",
    institution: "Escuela de Administración Pública · Universidad de Costa Rica",
    title: "Diplomado en Administración Aduanera y Bachillerato en Administración Aduanera y Comercio Exterior",
    subtitle: "Carrera 330212 · Plan de Estudio 1 (Bloque Común + 4 Énfasis de Licenciatura)",
    footnotes: [
      "* TCU: Para optar por el grado de Bachillerato, el estudiantado debe aprobar 300 horas de Trabajo Comunal Universitario (requiere 50% de créditos aprobados y SR-I).",
      "** Grados: Ciclo V concluye el Diplomado (89 créditos). Ciclo VIII concluye el Bachillerato (141 créditos). Los énfasis de Licenciatura suman 30 créditos adicionales + TFG."
    ],
    cycles: [
      {
        roman: "I",
        courses: [
          { code: "EG-I", name: "Curso Integrado de Humanidades I", cred: 6, req: [], co: [] },
          { code: "EG-", name: "Curso de Arte", cred: 2, req: [], co: [] },
          { code: "FL2075", name: "Técnicas de Expresión Escrita y Oral", cred: 2, req: [], co: [] },
          { code: "XP0243", name: "Métodos y Técnicas de Investigación", cred: 3, req: [], co: ["FL2075"] },
          { code: "MA0001", name: "Precálculo", cred: 0, req: [], co: [] },
          { code: "XE0156", name: "Introducción a la Economía", cred: 4, req: [], co: [] },
          { code: "XP0240", name: "Introducción al Estado, Sociedad y Comercio", cred: 2, req: [], co: [] }
        ]
      },
      {
        roman: "II",
        courses: [
          { code: "EG-II", name: "Curso Integrado de Humanidades II", cred: 6, req: ["EG-I"], co: [] },
          { code: "EF-", name: "Actividad Deportiva", cred: 0, req: [], co: [] },
          { code: "MA1021", name: "Cálculo para Ciencias Económicas I", cred: 4, req: ["MA0001"], co: [] },
          { code: "XP0201", name: "Economía Internacional", cred: 2, req: ["XE0156"], co: [] },
          { code: "XP0241", name: "Introducción al Derecho Aduanero", cred: 3, req: ["XP0240"], co: [], equiv: "Eq: XP0106" },
          { code: "XP0242", name: "Merceología y Clasificación I", cred: 3, req: ["XP0240"], co: [], equiv: "Eq: XP0106" }
        ]
      },
      {
        roman: "III",
        courses: [
          { code: "SR-I", name: "Seminario de Realidad Nacional I", cred: 2, req: ["EG-II"], co: [] },
          { code: "LM0348", name: "Inglés para Adm. y Comercio I", cred: 3, req: [], co: [] },
          { code: "XP0246", name: "Teoría de las Organizaciones", cred: 3, req: ["XP0201"], co: [] },
          { code: "XP0247", name: "Comercio Multilateral y Regional I", cred: 3, req: ["XP0240"], co: [], equiv: "Eq: XP0106" },
          { code: "XP0301", name: "Aspectos Legales del Procedimiento Admin.", cred: 3, req: [], co: [] },
          { code: "XP0244", name: "Merceología y Clasificación II", cred: 3, req: ["XP0242"], co: [], equiv: "Eq: XP0213" }
        ]
      },
      {
        roman: "IV",
        milestoneAfter: { tag: "Requisito para TCU: 50% de créditos + SR-I", diamond: "TCU*" },
        courses: [
          { code: "SR-II", name: "Seminario de Realidad Nacional II", cred: 2, req: ["SR-I"], co: [] },
          { code: "LM0349", name: "Inglés para Adm. y Comercio II", cred: 3, req: ["LM0348"], co: [] },
          { code: "XP0250", name: "Planificación Estratégica", cred: 3, req: ["XP0246"], co: [], equiv: "Eq: XP1002" },
          { code: "XP0249", name: "Comercio Multilateral y Regional II", cred: 3, req: ["XP0247"], co: [], equiv: "Eq: XP0302" },
          { code: "XP0527", name: "Derecho Aduanero", cred: 3, req: ["XP0301"], co: [] },
          { code: "XP0248", name: "Merceología y Clasificación III", cred: 3, req: ["XP0244"], co: [], equiv: "Eq: XP0233" }
        ]
      },
      {
        roman: "V",
        milestoneAfter: { tag: "Conclusión de Grado: Diplomado en Administración Aduanera (89 créditos)", diamond: "Diplomado**" },
        courses: [
          { code: "LM0350", name: "Inglés para Adm. y Comercio III", cred: 3, req: ["LM0349"], co: [] },
          { code: "XP0245", name: "Contabilidad para Comercio Internacional", cred: 3, req: [], co: [] },
          { code: "XP0502", name: "Regímenes Aduaneros y sus Procedimientos I", cred: 3, req: ["XP0527"], co: [] },
          { code: "XP0503", name: "Valoración Aduanera de Mercancías I", cred: 3, req: ["XP0527"], co: [] },
          { code: "XP0252", name: "Merceología y Clasificación IV", cred: 3, req: ["XP0248"], co: [], equiv: "Eq: XP0333" },
          { code: "XP0253", name: "Arancel y Barreras no Arancelarias", cred: 3, req: ["XP0248"], co: ["XP0252"], equiv: "Eq: XP0333 / CO: XP0105" }
        ]
      },
      {
        roman: "VI",
        courses: [
          { code: "LM0351", name: "Inglés para Adm. y Comercio IV", cred: 3, req: ["LM0350"], co: [] },
          { code: "XP0251", name: "Finanzas", cred: 3, req: ["XP0245"], co: [], equiv: "Eq: MA0230" },
          { code: "XP0254", name: "Mercadeo Estratégico", cred: 3, req: ["XP0250"], co: [], equiv: "Eq: XP4016" },
          { code: "XP0602", name: "Regímenes Aduaneros y sus Procedimientos II", cred: 3, req: ["XP0502"], co: [] },
          { code: "XP0603", name: "Valoración Aduanera de Mercancías II", cred: 3, req: ["XP0503"], co: [] },
          { code: "XP0255", name: "Normas de Origen", cred: 3, req: ["XP0253"], co: [], equiv: "Eq: XP0501" }
        ]
      },
      {
        roman: "VII",
        courses: [
          { code: "RP-1", name: "Repertorio", cred: 3, req: [], co: [] },
          { code: "XP0256", name: "Modelos de Negocios de la Economía Digital", cred: 3, req: ["XP0254"], co: [], equiv: "Eq: XP0801" },
          { code: "XP0258", name: "Acceso a Mercados en los Tratados Com.", cred: 3, req: ["XP0249", "XP0255"], co: [], equiv: "Eq: XP0401, XP0601" },
          { code: "XP0257", name: "Introducción a la Logística", cred: 3, req: ["XP0602", "XP0603"], co: [] },
          { code: "XP0259", name: "Control y Fiscalización Aduanera", cred: 3, req: ["XP0602"], co: [] },
          { code: "XP0260", name: "Taller Práctico", cred: 2, req: ["XP0252", "XP0253", "XP0255", "XP0602", "XP0603"], co: [], equiv: "Eq: XP0105, XP0501, XP0601" }
        ]
      },
      {
        roman: "VIII",
        milestoneAfter: { tag: "Conclusión de Grado: Bachillerato en Adm. Aduanera y Comercio Exterior (141 créditos)", diamond: "Bach.**" },
        courses: [
          { code: "OPT1090", name: "Optativo de Adm. Aduanera", cred: 3, req: [], co: [] },
          { code: "XP0264", name: "Formulación de Proyectos", cred: 3, req: ["XP0256"], co: [], equiv: "Eq: XP0804" },
          { code: "XP0262", name: "Administración de Tratados y Mejores Prácticas", cred: 3, req: ["XP0258"], co: [], equiv: "Eq: XP0560" },
          { code: "XP0263", name: "Comercio de Servicios I", cred: 3, req: ["XP0258"], co: [], equiv: "Eq: XP0560" },
          { code: "XP0261", name: "Facilitación del Comercio", cred: 3, req: ["XP0259"], co: [], equiv: "Eq: XP0803" },
          { code: "XP0265", name: "Taller de TICs con Énfasis en Pedimentación", cred: 2, req: ["XP0260"], co: [], equiv: "Eq: XP0702" }
        ]
      }
    ],
    emphases: [
      {
        id: "1",
        title: "Énfasis 1: Licenciatura con Énfasis en Comercio Internacional",
        cycles: [
          {
            roman: "IX",
            courses: [
              { code: "XP0312", name: "Seminario de Investigación", cred: 3, req: [], co: [] },
              { code: "XP0266", name: "Comercio de Mercancías", cred: 3, req: ["XP0263"], co: [], equiv: "Eq: XP0563" },
              { code: "XP0267", name: "Comercio de Servicios II", cred: 3, req: ["XP0263"], co: [], equiv: "Eq: XP0563" },
              { code: "XP0268", name: "Solución de Controversias", cred: 3, req: ["XP0262"], co: [], equiv: "Eq: XP0574" },
              { code: "XP0269", name: "Atracción de Inversión Extranjera Directa", cred: 3, req: ["XP0263"], co: [], equiv: "Eq: XP0563" }
            ]
          },
          {
            roman: "X",
            courses: [
              { code: "OPT1090", name: "Optativo de Adm. Aduanera", cred: 3, req: [], co: [] },
              { code: "XP0270", name: "Defensa Comercial", cred: 3, req: ["XP0266"], co: [], equiv: "Eq: XP0562" },
              { code: "XP0271", name: "Propiedad Intelectual", cred: 3, req: ["XP0267", "XP0269"], co: [] },
              { code: "XP0272", name: "Reglas de Origen y sus Procedimientos", cred: 3, req: ["XP0255", "XP0266"], co: [], equiv: "Eq: XP0601, XP0562" },
              { code: "XP0273", name: "Negociación de Tratados y Téc. de Negociación", cred: 3, req: ["XP0266", "XP0267", "XP0268", "XP0269"], co: [], equiv: "Eq: XP0562" }
            ]
          }
        ]
      },
      {
        id: "2",
        title: "Énfasis 2: Licenciatura con Énfasis en Logística y Cadena de Abastecimiento",
        cycles: [
          {
            roman: "IX",
            courses: [
              { code: "XP0312", name: "Seminario de Investigación", cred: 3, req: [], co: [] },
              { code: "XP0274", name: "Gestión de la Cadena de Abastecimiento", cred: 3, req: ["XP0257"], co: [], equiv: "Eq: XP0701" },
              { code: "XP0275", name: "Compra Venta Internacional y Medios de Pago", cred: 3, req: ["XP0257"], co: [], equiv: "Eq: XP0701" },
              { code: "XP0276", name: "Sistemas de Redes de Transporte", cred: 3, req: ["XP0257"], co: [], equiv: "Eq: XP0701" },
              { code: "XP0277", name: "Gestión de la Calidad en Logística", cred: 3, req: ["XP0257"], co: [], equiv: "Eq: XP0701" }
            ]
          },
          {
            roman: "X",
            courses: [
              { code: "OPT1090", name: "Optativo de Adm. Aduanera", cred: 3, req: [], co: [] },
              { code: "XP0278", name: "Gestión Estratégica de Compras", cred: 3, req: ["XP0274"], co: [] },
              { code: "XP0279", name: "Tecnologías de la Información en Logística", cred: 3, req: ["XP0274"], co: [] },
              { code: "XP0280", name: "Gestión de Inventarios y Almacenes", cred: 3, req: ["XP0274", "XP0275", "XP0276", "XP0277"], co: [] },
              { code: "XP0281", name: "Taller de Logística y Cadena de Abastecimiento", cred: 3, req: ["XP0274", "XP0275", "XP0276", "XP0277"], co: ["XP0278", "XP0279", "XP0280"] }
            ]
          }
        ]
      },
      {
        id: "3",
        title: "Énfasis 3: Licenciatura con Énfasis en Gestión de Organizaciones de Comercio Exterior",
        cycles: [
          {
            roman: "IX",
            courses: [
              { code: "XP0312", name: "Seminario de Investigación", cred: 3, req: [], co: [] },
              { code: "XP0282", name: "Mercadeo Internacional", cred: 3, req: ["XP0251", "XP0254", "XP0264"], co: [], equiv: "Eq: XP3005, XP0801, XP0901" },
              { code: "XP0283", name: "Gestión y Procesos de las Organizaciones", cred: 3, req: ["XP0251", "XP0254", "XP0264"], co: [], equiv: "Eq: XP3005, XP0801, XP0901" },
              { code: "XP0284", name: "Evaluación de Proyectos", cred: 3, req: ["XP0251", "XP0254", "XP0264"], co: [], equiv: "Eq: XP3005, XP0801, XP0901" },
              { code: "XP0285", name: "Gestión de la Financiación de Operaciones Int.", cred: 3, req: ["XP0251", "XP0254", "XP0264"], co: [], equiv: "Eq: XP3005, XP0801, XP0901" }
            ]
          },
          {
            roman: "X",
            courses: [
              { code: "OPT1090", name: "Optativo de Adm. Aduanera", cred: 3, req: [], co: [] },
              { code: "XP0287", name: "Gestión de Servicios", cred: 3, req: ["XP0282"], co: [] },
              { code: "XP0289", name: "Liderazgo y Gestión Efectiva de Equipos", cred: 3, req: ["XP0283"], co: [] },
              { code: "XP0286", name: "Gestión de Riesgos Operativos y Financieros", cred: 3, req: ["XP0285"], co: [] },
              { code: "XP0288", name: "Etiqueta, Protocolo y Cultura de Negocios", cred: 3, req: ["XP0285"], co: [] }
            ]
          }
        ]
      },
      {
        id: "4",
        title: "Énfasis 4: Licenciatura con Énfasis en Gestión Aduanera",
        cycles: [
          {
            roman: "IX",
            courses: [
              { code: "XP0312", name: "Seminario de Investigación", cred: 3, req: [], co: [] },
              { code: "XP0313", name: "Análisis de Datos para Comercio Internacional", cred: 3, req: ["MA1021", "XP0201", "XP0258"], co: [], equiv: "Eq: MA0230, XP0560" },
              { code: "XP0314", name: "Sistemas de Información Aduanera", cred: 3, req: ["XP0265"], co: [], equiv: "Eq: XP0104" },
              { code: "XP0315", name: "Regímenes Aduaneros y sus Procedimientos III", cred: 3, req: ["XP0602"], co: [] },
              { code: "XP0316", name: "Derecho Aduanero Especializado", cred: 3, req: ["XP0265", "XP0527", "XP0602"], co: [], equiv: "Eq: XP0104" }
            ]
          },
          {
            roman: "X",
            courses: [
              { code: "OPT1090", name: "Optativo de Adm. Aduanera", cred: 3, req: [], co: [] },
              { code: "XP0272", name: "Reglas de Origen y sus Procedimientos", cred: 3, req: ["XP0255", "XP0266"], co: [], equiv: "Eq: XP0601, XP0562" },
              { code: "XP0317", name: "Gestión e Inteligencia del Riesgo Aduanero", cred: 3, req: ["XP0259", "XP0313", "XP0314"], co: [], equiv: "Eq: XP0803" },
              { code: "XP0318", name: "Política Aduanera y Gestión Tributaria", cred: 3, req: ["XP0259", "XP0260", "XP0313", "XP0314", "XP0315", "XP0316"], co: [], equiv: "Eq: XP0803, XP0702" },
              { code: "XP0319", name: "Gerencia Aduanera", cred: 3, req: ["XP0259", "XP0264", "XP0314"], co: [], equiv: "Eq: XP0803, XP0901" }
            ]
          }
        ]
      }
    ],
    optativesTitle: "Bloque Optativo · Optativos de Administración Aduanera (OPT1090)",
    optatives: [
      { code: "XP0290", name: "Construcción e Interpretación de Indicadores de Gestión", req: "XP0250" },
      { code: "XP0291", name: "Economía de la Innovación", req: "XP0250" },
      { code: "XP0292", name: "Economía Política Internacional", req: "XP0249" },
      { code: "XP0293", name: "Elementos Esenciales en los Negocios Internacionales", req: "" },
      { code: "XP0294", name: "Emprendimiento Social", req: "XP0254" },
      { code: "XP0295", name: "Estudios de Mercado", req: "XP0254" },
      { code: "XP0296", name: "Financiamiento y Banca Internacional", req: "XP0251" },
      { code: "XP0297", name: "Haciendo Negocios con Asia", req: "XP0254" },
      { code: "XP0298", name: "Haciendo Negocios con Oriente Medio y África", req: "XP0254" },
      { code: "XP0299", name: "Haciendo Negocios con la Unión Europea", req: "XP0254" },
      { code: "XP0303", name: "Interpretando Datos Estadísticos", req: "XP0243" },
      { code: "XP0304", name: "Logística Inversa y Medio Ambiente", req: "XP0257" },
      { code: "XP0305", name: "Manejo de Bases de Datos", req: "" },
      { code: "XP0306", name: "OMA - Tendencias y Actualidad", req: "XP0259" },
      { code: "XP0307", name: "OMC - Tendencias y Actualidad", req: "XP0249" },
      { code: "XP0308", name: "Pasantía Profesional", req: "XP0260" },
      { code: "XP0309", name: "Presentando Licitaciones Internacionales", req: "" },
      { code: "XP0310", name: "Técnicas de Búsqueda de Empleo y Selección de Personal", req: "" },
      { code: "XP0311", name: "Toma de Decisiones", req: "XP0250" }
    ]
  },
  {
    id: "ie-energia-2026",
    careerCode: "420201",
    version: "Plan 2026",
    status: "vigente",
    updatedAt: "2025-11-06",
    institution: "Escuela de Ingeniería Eléctrica · Universidad de Costa Rica",
    title: "Bachillerato en Ingeniería Eléctrica - Énfasis en Sistemas de Energía",
    subtitle: "Resolución VD-13502-2025, del 06 de noviembre de 2025",
    footnotes: [
      "* TCU: 300 horas de Trabajo Comunal Universitario (requiere 50% de créditos de bachillerato y Seminario de Realidad Nacional I).",
      "** Práctica Profesional: 300 horas de Práctica Profesional (requiere haber aprobado 107 créditos para solicitar el permiso)."
    ],
    cycles: [
      {
        roman: "I",
        courses: [
          { code: "EG-I", name: "Curso Integrado de Humanidades I", cred: 6, req: [], co: [] },
          { code: "QU-0100", name: "Química General I + Lab. QU-0101", cred: 4, req: [], co: ["QU-0101"] },
          { code: "MA-1101", name: "Cálculo I", cred: 3, req: [], co: [] },
          { code: "MA-1004", name: "Álgebra Lineal", cred: 3, req: [], co: [] },
          { code: "EF-", name: "Actividad Deportiva", cred: 0, req: [], co: [] },
          { code: "EG-", name: "Curso de Arte", cred: 2, req: [], co: [] }
        ]
      },
      {
        roman: "II",
        courses: [
          { code: "EG-II", name: "Curso Integrado de Humanidades II", cred: 6, req: ["EG-I"], co: [] },
          { code: "CI-0202", name: "Principios de Informática", cred: 4, req: ["MA-1101"], co: [] },
          { code: "MA-1002", name: "Cálculo II", cred: 4, req: ["MA-1101"], co: [] },
          { code: "FS-0210", name: "Física General I + Lab. FS-0211", cred: 4, req: ["MA-1101"], co: ["FS-0211"] }
        ]
      },
      {
        roman: "III",
        courses: [
          { code: "IM-0101", name: "Gráfica", cred: 3, req: [], co: ["MA-1002"] },
          { code: "IE-0209", name: "Circuitos Lineales I", cred: 3, req: ["MA-1002", "MA-1004", "FS-0210"], co: ["FS-0310", "MA-1005"] },
          { code: "MA-1003", name: "Cálculo III", cred: 4, req: ["MA-1002"], co: ["MA-1004"] },
          { code: "FS-0310", name: "Física General II + Lab. FS-0311", cred: 4, req: ["MA-1002", "FS-0210"], co: ["FS-0311"] },
          { code: "MA-1005", name: "Ecuaciones Diferenciales", cred: 4, req: ["MA-1002", "MA-1004"], co: [] }
        ]
      },
      {
        roman: "IV",
        milestoneAfter: { tag: "50% de créditos + SR-I para TCU", diamond: "TCU*" },
        courses: [
          { code: "IM-0207", name: "Mecánica I", cred: 3, req: ["FS-0210", "MA-1002", "IM-0101"], co: [] },
          { code: "IE-0309", name: "Circuitos Lineales II", cred: 3, req: ["IE-0209", "MA-1005", "FS-0310"], co: ["FS-0410"] },
          { code: "IE-0247", name: "Señales y Sistemas I", cred: 3, req: ["MA-1005", "IE-0209", "CI-0202"], co: [] },
          { code: "FS-0410", name: "Física General III + Lab. FS-0411", cred: 4, req: ["MA-1003", "FS-0310"], co: ["FS-0411"] },
          { code: "IE-0313", name: "Electrónica I", cred: 3, req: ["IE-0209"], co: [] },
          { code: "SR-I", name: "Seminario de Realidad Nacional I", cred: 2, req: ["EG-II"], co: [] }
        ]
      },
      {
        roman: "V",
        courses: [
          { code: "IM-0307", name: "Mecánica II", cred: 3, req: ["IM-0207"], co: [] },
          { code: "IE-0323", name: "Sistemas Digitales I", cred: 4, req: ["IE-0313"], co: [] },
          { code: "IE-0347", name: "Señales y Sistemas II", cred: 3, req: ["IE-0247"], co: [] },
          { code: "IE-0307", name: "Electromagnetismo I", cred: 3, req: ["FS-0410", "IE-0247", "IE-0313", "MA-1003"], co: [] },
          { code: "IE-0413", name: "Electrónica II", cred: 3, req: ["IE-0247", "IE-0313"], co: [] },
          { code: "IE-0308", name: "Laboratorio de Electrónica I", cred: 3, req: ["IE-0309", "IE-0313"], co: [] }
        ]
      },
      {
        roman: "VI",
        milestoneAfter: { tag: "107 créditos aprobados para Práctica Profesional", diamond: "Práctica**" },
        courses: [
          { code: "RP-", name: "Repertorio", cred: 3, req: [], co: [] },
          { code: "IE-0281", name: "Termofluidos", cred: 3, req: ["FS-0310", "QU-0100"], co: [] },
          { code: "IE-0405", name: "Modelos Probabilísticos de Señales", cred: 3, req: ["IE-0347"], co: [] },
          { code: "IE-0315", name: "Máquinas Eléctricas I + Lab. IE-0316", cred: 4, req: ["IE-0307", "IE-0309"], co: ["IE-0316"] },
          { code: "IE-0408", name: "Laboratorio de Electrónica II", cred: 3, req: ["IE-0308", "IE-0413"], co: [] },
          { code: "IE-0501", name: "Responsabilidad en el Ejercicio Prof.", cred: 1, req: ["IE-0307"], co: [] }
        ]
      },
      {
        roman: "VII",
        courses: [
          { code: "IE-OPT1", name: "Optativa I", cred: 3, req: [], co: [] },
          { code: "IE-0365", name: "Transmisión de Potencia", cred: 3, req: ["IE-0315"], co: [] },
          { code: "IE-0431", name: "Sistemas de Control", cred: 3, req: ["IE-0347"], co: [] },
          { code: "IE-0615", name: "Máquinas Eléctricas II + Lab. IE-0616", cred: 4, req: ["IE-0315", "IE-0347"], co: ["IE-0616"] },
          { code: "IE-0381", name: "Ciencia de los Materiales", cred: 3, req: ["FS-0410", "QU-0100"], co: [] },
          { code: "SR-II", name: "Seminario de Realidad Nacional II", cred: 2, req: ["SR-I"], co: [] }
        ]
      },
      {
        roman: "VIII",
        courses: [
          { code: "IE-OPT2", name: "Optativa II", cred: 3, req: [], co: [] },
          { code: "IE-0469", name: "Sistemas de Potencia I", cred: 3, req: ["IE-0365", "IE-0615"], co: [] },
          { code: "IE-0499", name: "Proyecto Eléctrico", cred: 3, req: ["IE-0431"], co: [] },
          { code: "IE-0471", name: "Diseño Eléctrico Industrial I", cred: 3, req: ["IE-0315"], co: [] },
          { code: "IE-0479", name: "Ingeniería Económica", cred: 3, req: ["IE-0501"], co: [] }
        ]
      }
    ],
    emphases: [],
    optativesTitle: "Cursos Optativos (Ejemplos destacados)",
    optatives: [
      { code: "IE-0117", name: "Programación bajo plataformas abiertas", req: "CI-0202" },
      { code: "IE-0435", name: "Inteligencia artificial aplicada a la ingeniería eléctrica", req: "IE-0347, CI-0202" },
      { code: "IE-0457", name: "Conservación de la energía eléctrica", req: "IE-0315, IE-0316" },
      { code: "IE-0559", name: "Energía solar fotovoltaica", req: "IE-0315, IE-0316" }
    ]
  }
];

/* =========================================================================
   2. ESTADO DE LA APLICACIÓN, CATÁLOGO MODULAR (planes/*.json) Y PERSISTENCIA
   ========================================================================= */
const STORAGE_KEY = "mallas_ucr_portal_v1";
const PROGRESS_KEY = "mallas_ucr_progress_v1";
const HISTORY_KEY = "mallas_ucr_history_v1";
const PLANNER_KEY = "mallas_ucr_planner_v1";
const FAV_ENFASIS_KEY = "mallas_ucr_fav_enfasis_v1";
const FAV_PLANS_KEY = "mallas_ucr_fav_plans_v1";
const EXTERNAL_INDEX_URL = "./planes/indice.json";
const EXTERNAL_PLAN_DIR = "./planes/";
const LEGACY_CATALOG_URL = "./planes.json";

let plans = [];
let activePlanId = null;
let currentView = "home"; // "home" | "plan"
let homeStatusFilter = "vigente"; // "all" | "vigente" | "transicion" | "historico" (inicia en vigentes)
let homeSearchQuery = "";
let isAdminMode = false;
let isEditMode = false;
let clickMode = "deps"; // "deps" | "progress" | "history" | "planner"
let activeSelectedCode = null;
let passedMap = {}; // { planId: [code1, code2] }
let historyMap = {}; // { planId: [ { id, term: 'I'|'II'|'III', year: 2026, courses: [...] } ] }
let plannerMap = {}; // { planId: { assumeEnrolledPassed: true, selectedCourses: [...] } }
let favEnfasisMap = {}; // { planId: emphasisId }
let favPlans = []; // [planId1, planId2]
let plannerValidCombos = [];
let plannerComboIndex = 0;
let editingGroupTarget = null; // { courseCode, groupId }
let lastParsedScheduleLines = [];
let lastParsedScheduleCourses = [];
let activeHistoryCycleId = null;
let editingCourseTarget = null; // { scope: 'common'|'emphasis', enfIdx, cycIdx, courseIdx }
let searchStatusFilter = "vigente"; // "all" | "vigente" | "transicion" | "historico"

const STATUS_META = {
  vigente: { label: "Vigente", badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  transicion: { label: "En transición", badgeClass: "bg-amber-100 text-amber-800 border-amber-200" },
  historico: { label: "Histórico", badgeClass: "bg-slate-200 text-slate-700 border-slate-300" }
};

/**
 * Activa o desactiva el Modo Admin (oculta/muestra botones de edición, creación y JSON).
 * Si se sale del Modo Admin mientras el Modo Edición está activo, lo cierra limpiamente.
 */
function setAdminMode(enabled, notify = false) {
  isAdminMode = Boolean(enabled);
  document.body.classList.toggle("is-admin", isAdminMode);

  if (!isAdminMode && isEditMode) {
    isEditMode = false;
    document.body.classList.remove("edit-mode");
    document.getElementById("editModeBanner").classList.add("hidden");
    const editBtn = document.getElementById("btnToggleEdit");
    if (editBtn) {
      editBtn.textContent = "Editar Malla";
      editBtn.classList.remove("bg-amber-500", "text-slate-950");
    }
    renderActivePlan();
  }

  if (notify) {
    showToast(
      isAdminMode
        ? "Modo Admin activado. Ahora ves las herramientas de edición y exportación JSON."
        : "Modo Admin desactivado. Estás viendo la interfaz pública."
    );
  }
}

/**
 * Revisa si la URL incluye ?admin=1 o ?admin=true al cargar la página.
 */
function detectInitialAdminMode() {
  try {
    const params = new URLSearchParams(window.location.search);
    const val = (params.get("admin") || "").toLowerCase();
    if (val === "1" || val === "true") {
      setAdminMode(true, false);
    }
  } catch (e) {}
}

function getStatusInfo(status) {
  return STATUS_META[status] || STATUS_META.vigente;
}

function normalizePlanMeta(p) {
  if (!p.status) p.status = "vigente";
  if (!p.version) p.version = "Plan 1";
  if (!p.careerCode) p.careerCode = "";
  if (!p.updatedAt) p.updatedAt = new Date().toISOString().slice(0, 10);
  return p;
}

/**
 * Devuelve el nombre de archivo .json limpio y consistente para cada carrera
 * (por ejemplo: "aduanas-ucr-plan1.json" o "330212-plan-2026.json").
 */
function getPlanFileName(plan) {
  if (plan && plan.fileName) {
    return plan.fileName.endsWith(".json") ? plan.fileName : `${plan.fileName}.json`;
  }
  const rawBase = (plan && plan.id)
    ? plan.id
    : `${(plan && plan.careerCode) || ""}-${(plan && plan.title) || "plan"}`;
  const clean = rawBase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50) || "plan";
  return `${clean}.json`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    plans = raw ? JSON.parse(raw) : structuredClone(DEFAULT_PLANS);
    if (!Array.isArray(plans) || plans.length === 0) {
      plans = structuredClone(DEFAULT_PLANS);
    }
    plans = plans.map(normalizePlanMeta);
    const rawProg = localStorage.getItem(PROGRESS_KEY);
    passedMap = rawProg ? JSON.parse(rawProg) : {};
    const rawHist = localStorage.getItem(HISTORY_KEY);
    historyMap = rawHist ? JSON.parse(rawHist) : {};
    const rawPlan = localStorage.getItem(PLANNER_KEY);
    plannerMap = rawPlan ? JSON.parse(rawPlan) : {};
    const rawFav = localStorage.getItem(FAV_ENFASIS_KEY);
    favEnfasisMap = rawFav ? JSON.parse(rawFav) : {};
    const rawFavPlans = localStorage.getItem(FAV_PLANS_KEY);
    favPlans = rawFavPlans ? JSON.parse(rawFavPlans) : [];
    if (!Array.isArray(favPlans)) favPlans = [];
  } catch (e) {
    plans = structuredClone(DEFAULT_PLANS);
    passedMap = {};
    historyMap = {};
    plannerMap = {};
    favEnfasisMap = {};
    favPlans = [];
  }
  activePlanId = plans[0].id;
}

/**
 * Carga automáticamente los planes individuales listados en ./planes/indice.json
 * (ej. ["aduanas-ucr-plan1.json", "ie-energia-2026.json"]).
 * Si aún no existe indice.json, intenta como respaldo ./planes.json.
 * Conserva siempre los planes creados localmente y el historial del estudiante.
 */
async function loadRemoteCatalog() {
  const badgeEl = document.getElementById("catalogSourceBadge");
  const cacheBust = `?t=${Date.now()}`;

  try {
    // 1. Intentar cargar el índice modular (planes/indice.json)
    const idxRes = await fetch(`${EXTERNAL_INDEX_URL}${cacheBust}`, { cache: "no-store" });
    if (idxRes.ok) {
      const idxData = await idxRes.json();
      const entries = Array.isArray(idxData) ? idxData : (Array.isArray(idxData.files) ? idxData.files : []);

      if (entries.length > 0) {
        const results = await Promise.allSettled(
          entries.map(async (entry) => {
            const rawPath = typeof entry === "string" ? entry : (entry && entry.file);
            if (!rawPath) return null;
            const url = rawPath.startsWith("http") || rawPath.startsWith("./") || rawPath.startsWith("/") || rawPath.startsWith("planes/")
              ? rawPath
              : `${EXTERNAL_PLAN_DIR}${rawPath}`;
            const res = await fetch(`${url}${cacheBust}`, { cache: "no-store" });
            if (!res.ok) return null;
            const planObj = await res.json();
            if (!planObj || !planObj.title || !Array.isArray(planObj.cycles)) return null;
            planObj.fileName = rawPath.split("/").pop();
            return normalizePlanMeta(planObj);
          })
        );

        const remotePlans = results
          .filter(r => r.status === "fulfilled" && r.value)
          .map(r => r.value);

        if (remotePlans.length > 0) {
          const remoteIds = new Set(remotePlans.map(p => p.id));
          const localOnlyPlans = plans.filter(p => p._isLocalCustom && !remoteIds.has(p.id));
          plans = [...remotePlans, ...localOnlyPlans];
          if (!plans.some(p => p.id === activePlanId)) activePlanId = plans[0].id;
          savePlans();
          if (currentView === "home") renderHomeView();
          else renderActivePlan();
          if (badgeEl) {
            badgeEl.textContent = `Catálogo modular sincronizado desde planes/indice.json (${remotePlans.length} ${remotePlans.length === 1 ? "carrera" : "carreras"}).`;
          }
          return;
        }
      }
    }

    // 2. Respaldo: intentar cargar un archivo único ./planes.json si existiera
    const legacyRes = await fetch(`${LEGACY_CATALOG_URL}${cacheBust}`, { cache: "no-store" });
    if (!legacyRes.ok) throw new Error("No external catalog");
    const data = await legacyRes.json();
    const remotePlans = Array.isArray(data) ? data : (Array.isArray(data.plans) ? data.plans : null);
    if (!remotePlans || remotePlans.length === 0) return;

    const remoteIds = new Set(remotePlans.map(p => p.id));
    const localOnlyPlans = plans.filter(p => p._isLocalCustom && !remoteIds.has(p.id));

    plans = [...remotePlans.map(normalizePlanMeta), ...localOnlyPlans];
    if (!plans.some(p => p.id === activePlanId)) activePlanId = plans[0].id;
    savePlans();
    if (currentView === "home") renderHomeView();
    else renderActivePlan();
    if (badgeEl) {
      badgeEl.textContent = `Catálogo sincronizado desde planes.json (${remotePlans.length} ${remotePlans.length === 1 ? "plan" : "planes"}).`;
    }
  } catch (err) {
    if (badgeEl) {
      badgeEl.textContent = `Catálogo local activo (${plans.length} ${plans.length === 1 ? "plan" : "planes"}).`;
    }
  }
}

function savePlans() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  } catch (e) {
    showToast("No se pudo guardar en el almacenamiento local.");
  }
}

function saveProgress() {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(passedMap));
  } catch (e) {}
}

function saveHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(historyMap));
  } catch (e) {}
}

function savePlanner() {
  try {
    localStorage.setItem(PLANNER_KEY, JSON.stringify(plannerMap));
  } catch (e) {}
}

function saveFavEnfasis() {
  try {
    localStorage.setItem(FAV_ENFASIS_KEY, JSON.stringify(favEnfasisMap));
  } catch (e) {}
}

function saveFavPlans() {
  try {
    localStorage.setItem(FAV_PLANS_KEY, JSON.stringify(favPlans));
  } catch (e) {}
}

function toggleFavPlan(planId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const idx = favPlans.indexOf(planId);
  if (idx >= 0) {
    favPlans.splice(idx, 1);
    showToast("Carrera quitada de tu acceso rápido.");
  } else {
    favPlans.unshift(planId);
    showToast("★ Carrera fijada en la pantalla de inicio.");
  }
  saveFavPlans();
  if (currentView === "home") renderHomeView();
}

function syncFavEnfasisButton(plan) {
  const btn = document.getElementById("btnFavEnfasis");
  const sel = document.getElementById("enfasisFilter");
  if (!btn || !sel || !plan) return;

  const currentVal = sel.value || "all";
  const savedFav = favEnfasisMap[plan.id];

  if (currentVal === "all") {
    btn.textContent = savedFav ? "★ Fijado" : "☆ Fijar";
    btn.classList.toggle("is-fav", Boolean(savedFav));
    btn.title = savedFav
      ? "Quitar tu énfasis favorito guardado para esta carrera"
      : "Selecciona un énfasis para fijarlo como predeterminado";
  } else {
    const isCurrentFav = savedFav === currentVal;
    btn.textContent = isCurrentFav ? "★ Favorito" : "☆ Fijar";
    btn.classList.toggle("is-fav", isCurrentFav);
    btn.title = isCurrentFav
      ? "Quitar este énfasis como predeterminado"
      : "Guardar este énfasis como predeterminado para esta carrera";
  }
}

function getActivePlan() {
  return plans.find(p => p.id === activePlanId) || plans[0];
}

/**
 * Obtiene el estado más reciente de cada curso a partir del historial del estudiante
 * combinado con los aprobados manuales, para reflejarlo en la malla curricular.
 */
function getCourseStatusSets(planId) {
  const passed = new Set(passedMap[planId] || []);
  const enrolled = new Set();
  const failed = new Set();
  const cycles = (historyMap[planId] || []).slice().sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    const order = { I: 1, II: 2, III: 3 };
    return (order[a.term] || 0) - (order[b.term] || 0);
  });

  cycles.forEach(cyc => {
    (cyc.courses || []).forEach(c => {
      const code = (c.code || "").toUpperCase();
      if (!code) return;
      if (c.status === "aprobado") {
        passed.add(code);
        enrolled.delete(code);
        failed.delete(code);
      } else if (c.status === "matriculado") {
        if (!passed.has(code)) {
          enrolled.add(code);
          failed.delete(code);
        }
      } else if (c.status === "reprobado") {
        if (!passed.has(code) && !enrolled.has(code)) {
          failed.add(code);
        }
      }
    });
  });

  return { passed, enrolled, failed };
}

/* =========================================================================
   3. UTILIDADES VISUALES Y RENDERIZADO DE LA MALLA
   ========================================================================= */
const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add("hidden"), 3200);
}

function openModal(id) {
  const m = document.getElementById(id);
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.add("hidden");
  m.classList.remove("flex");
}

function formatCodeLines(codes, perLine = 2) {
  const lines = [];
  for (let i = 0; i < codes.length; i += perLine) {
    lines.push(codes.slice(i, i + perLine).join(", "));
  }
  return lines;
}

function getElbowArrowSVG() {
  return `
    <svg class="elbow-arrow" viewBox="0 0 14 18" aria-hidden="true">
      <path d="M 0 3 L 8 3 L 8 13" fill="none" stroke="#111827" stroke-width="1.5" stroke-linecap="square" />
      <polygon points="4.5,11 11.5,11 8,17.5" fill="#111827" />
    </svg>
  `;
}

function sumCredits(courses) {
  return (courses || []).reduce((acc, c) => acc + (Number(c.cred) || 0), 0);
}

/**
 * Devuelve todas las siglas individuales de un ciclo, separando teoría y
 * laboratorio en cursos divididos para poder aprobar/desmarcar el bloque completo.
 */
function getCycleCourseCodes(cycle) {
  const codes = [];
  (cycle.courses || []).forEach(c => {
    const splitInfo = parseSplitCourse(c);
    if (splitInfo) {
      codes.push(splitInfo.mainCode, splitInfo.labCode);
    } else if (c.code) {
      codes.push(c.code);
    }
  });
  return codes;
}

/**
 * Calcula los créditos aprobados de un curso, contabilizando por separado
 * la teoría y el laboratorio cuando se trata de una cápsula dividida.
 */
function getPassedCreditsForCourse(course, passedSet) {
  const splitInfo = parseSplitCourse(course);
  if (!splitInfo) {
    return passedSet.has(course.code) ? (Number(course.cred) || 0) : 0;
  }
  let earned = 0;
  if (passedSet.has(splitInfo.mainCode)) earned += splitInfo.mainCred;
  if (passedSet.has(splitInfo.labCode)) earned += splitInfo.labCred;
  return earned;
}

/**
 * Detecta si un curso combina teoría + laboratorio (ej. "Química General I + Lab. QU-0101"
 * o mediante la propiedad explícita course.lab) para renderizar la cápsula dividida
 * en dos mitades con sus créditos separados (ej. 3 y 1).
 */
function parseSplitCourse(course) {
  if (course.lab && course.lab.code) {
    const labCred = Number(course.lab.cred) || 1;
    const mainCred = Math.max(0, (Number(course.cred) || 0) - labCred);
    return {
      mainCode: course.code,
      mainName: course.name,
      mainCred,
      labCode: course.lab.code,
      labName: course.lab.name || `Lab. ${course.name}`,
      labCred
    };
  }
  const match = (course.name || "").match(/^(.+?)\s*\+\s*Lab\.?\s+([A-Z]{1,4}-?\d{3,4})$/i);
  if (!match) return null;
  const baseName = match[1].trim();
  const labCode = match[2].trim().toUpperCase();
  const totalCred = Number(course.cred) || 0;
  const labCred = totalCred > 1 ? 1 : 0;
  const mainCred = Math.max(0, totalCred - labCred);
  return {
    mainCode: course.code,
    mainName: baseName,
    mainCred,
    labCode,
    labName: `Lab. ${baseName}`,
    labCred
  };
}

function buildCourseSlotHTML(course, scope, enfIdx, cycIdx, courseIdx, statusSets) {
  const hasReq = course.req && course.req.length > 0;
  const hasCo = course.co && course.co.length > 0;
  const hasEquiv = Boolean(course.equiv);
  let reqBlockHTML = `<div class="req-block"></div>`;

  if (hasReq || hasCo) {
    const reqLines = hasReq
      ? formatCodeLines(course.req, 2).map(l => `<span class="req-line">${l}</span>`).join("")
      : "";
    const coLines = hasCo
      ? formatCodeLines(course.co, 2).map(l => `<span class="co-badge">CO: ${l}</span>`).join("")
      : "";
    const equivHTML = hasEquiv
      ? `<span class="equiv-note">${course.equiv}</span>`
      : "";

    reqBlockHTML = `
      <div class="req-block">
        <div class="req-inner">
          <div class="req-text-stack">
            ${reqLines}
            ${coLines}
            ${equivHTML}
          </div>
          ${getElbowArrowSVG()}
        </div>
      </div>
    `;
  } else if (hasEquiv) {
    reqBlockHTML = `
      <div class="req-block">
        <span class="equiv-note">${course.equiv}</span>
      </div>
    `;
  }

  const reqAttr = (course.req || []).join(",");
  const coAttr = (course.co || []).join(",");
  const splitInfo = parseSplitCourse(course);

  const getStatusMeta = (code) => {
    const isP = statusSets.passed.has(code);
    const isE = !isP && statusSets.enrolled.has(code);
    const isF = !isP && !isE && statusSets.failed.has(code);
    const cls = isP ? "is-passed" : (isE ? "is-enrolled" : (isF ? "is-failed" : ""));
    const badge = isP
      ? '<span class="passed-check">✓</span>'
      : (isE
          ? '<span class="status-pill-tag enrolled">En curso</span>'
          : (isF ? '<span class="status-pill-tag failed">Perdido</span>' : ''));
    return { isP, isE, isF, cls, badge };
  };

  let outerStatusClass = "";
  let outerBadgeHTML = "";
  let pillBodyHTML = "";

  if (splitInfo) {
    const mainSt = getStatusMeta(splitInfo.mainCode);
    const labSt = getStatusMeta(splitInfo.labCode);
    // Si ambas mitades están aprobadas, el borde exterior también se ilumina en verde
    if (mainSt.isP && labSt.isP) outerStatusClass = "is-passed";
    pillBodyHTML = `
      <div class="course-split-top ${mainSt.cls}" data-part-code="${splitInfo.mainCode}" title="Clic en modo Aprobados para marcar solo ${splitInfo.mainCode}">
        ${mainSt.badge}
        <div class="course-code">${splitInfo.mainCode}</div>
        <div class="course-name">${splitInfo.mainName}</div>
        <div class="course-cred">(${splitInfo.mainCred})</div>
      </div>
      <div class="course-split-bottom ${labSt.cls}" data-part-code="${splitInfo.labCode}" title="Clic en modo Aprobados para marcar solo ${splitInfo.labCode}">
        ${labSt.badge}
        <div class="course-code">${splitInfo.labCode}</div>
        <div class="course-name">${splitInfo.labName}</div>
        <div class="course-cred">(${splitInfo.labCred})</div>
      </div>
    `;
  } else {
    const st = getStatusMeta(course.code);
    outerStatusClass = st.cls;
    outerBadgeHTML = st.badge;
    pillBodyHTML = `
      <div class="course-code">${course.code}</div>
      <div class="course-name">${course.name}</div>
      <div class="course-cred">(${course.cred})</div>
    `;
  }

  return `
    <div class="course-slot">
      ${reqBlockHTML}
      <div class="course-pill ${outerStatusClass} ${splitInfo ? "is-split" : ""}"
           data-code="${course.code}"
           data-lab-code="${splitInfo ? splitInfo.labCode : ""}"
           data-name="${course.name}"
           data-cred="${course.cred}"
           data-req="${reqAttr}"
           data-co="${coAttr}"
           data-equiv="${(course.equiv || "").replace(/"/g, "&quot;")}"
           data-scope="${scope}"
           data-enf="${enfIdx}"
           data-cyc="${cycIdx}"
           data-idx="${courseIdx}">
        ${outerBadgeHTML}
        ${pillBodyHTML}
      </div>
    </div>
  `;
}

function buildCycleRowHTML(cycle, scope, enfIdx, cycIdx, statusSets) {
  const cycleCredits = sumCredits(cycle.courses);
  const cols = Math.max(cycle.courses.length + (isAdminMode && isEditMode ? 1 : 0), 5);
  const cycleCodes = getCycleCourseCodes(cycle);
  const isCycleComplete = cycleCodes.length > 0 && cycleCodes.every(code => statusSets.passed.has(code));

  let html = `
    <div class="cycle-row">
      <div class="cycle-roman">
        <div>${cycle.roman}</div>
        <button type="button" onclick="toggleCyclePassed('${scope}', ${enfIdx}, ${cycIdx})"
          class="progress-only no-print cycle-approve-btn ${isCycleComplete ? "is-complete" : ""}"
          title="${isCycleComplete ? `Desmarcar todo el Ciclo ${cycle.roman}` : `Marcar todo el Ciclo ${cycle.roman} como aprobado`}">
          ${isCycleComplete ? "✓ Listo" : "✓ Todo"}
        </button>
        ${(isAdminMode && isEditMode) ? `
        <button type="button" onclick="deleteCycle('${scope}', ${enfIdx}, ${cycIdx})"
          class="edit-only mx-auto mt-1 text-[10px] text-red-500 hover:text-red-700 font-sans font-bold"
          title="Eliminar ciclo">✕</button>` : ""}
      </div>
      <div class="cycle-courses" style="--cols: ${cols};">
        ${cycle.courses.map((c, idx) => buildCourseSlotHTML(c, scope, enfIdx, cycIdx, idx, statusSets)).join("")}
        <div class="course-slot">
          <div class="req-block"></div>
          <button type="button" class="add-course-btn" onclick="openCourseModal('${scope}', ${enfIdx}, ${cycIdx}, -1)">
            + Curso
          </button>
        </div>
      </div>
      <div class="cycle-credits">${cycleCredits}</div>
    </div>
  `;

  if (cycle.milestoneAfter) {
    const isTcuMilestone = /\btcu\b/i.test(`${cycle.milestoneAfter.diamond || ""} ${cycle.milestoneAfter.tag || ""}`);
    const isTcuPassed = isTcuMilestone && statusSets.passed.has("TCU");
    const tcuAttr = isTcuMilestone
      ? `onclick="toggleTcuMilestone()" title="${isTcuPassed ? "TCU aprobado (clic en modo Aprobados para desmarcar)" : "Clic en modo Aprobados para marcar el TCU como aprobado"}"`
      : "";
    const tcuClass = isTcuMilestone ? `is-tcu-milestone ${isTcuPassed ? "is-tcu-passed" : ""}` : "";

    html += `
      <div class="milestone-divider ${tcuClass}">
        <div class="dashed-line-wrap">
          <div class="dashed-line"></div>
          <span class="milestone-tag" ${tcuAttr}>${isTcuPassed ? "✓ TCU Aprobado · " : ""}${cycle.milestoneAfter.tag}</span>
          <div class="dashed-line"></div>
        </div>
        <div class="diamond-cell">
          <div class="diamond-box" ${tcuAttr}>
            <span class="diamond-label">${isTcuPassed ? "✓ " : ""}${cycle.milestoneAfter.diamond}</span>
          </div>
        </div>
      </div>
    `;
  }

   if (cycle.footnotes && cycle.footnotes.length > 0) {
    html += `
      <div class="block-footnotes">
        ${cycle.footnotes.map(f => `<p>${f}</p>`).join("")}
      </div>
    `;
  }

  return html;
}

function renderPlanSelector() {
  const plan = getActivePlan();
  const labelEl = document.getElementById("currentPlanBtnLabel");
  if (!labelEl) return;
  if (currentView === "home") {
    labelEl.textContent = "Buscar carrera...";
  } else if (plan) {
    const prefix = plan.careerCode ? `[${plan.careerCode}] ` : "";
    labelEl.textContent = `${prefix}${plan.title}`;
  }
}

/**
 * Cambia a la pantalla de inicio (menú principal de carreras).
 */
 function showHomeView(pushHistory = true) {
  currentView = "home";
  document.body.classList.add("view-home");
  document.getElementById("homeContainer").classList.remove("hidden");

  // Si estaba activo el modo edición, lo cerramos limpiamente al volver al inicio
  if (isEditMode) {
    isEditMode = false;
    document.body.classList.remove("edit-mode");
    document.getElementById("editModeBanner").classList.add("hidden");
    const editBtn = document.getElementById("btnToggleEdit");
    if (editBtn) {
      editBtn.textContent = "Editar Malla";
      editBtn.classList.remove("bg-amber-500", "text-slate-950");
    }
  }

   const enfSel = document.getElementById("enfasisFilter");
  if (enfSel) enfSel.dataset.planId = "";
    
  clearHighlights();
  renderPlanSelector();
  renderHomeView();

 try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("plan")) {
      url.searchParams.delete("plan");
      if (pushHistory) {
        window.history.pushState({ view: "home" }, "", url.toString());
      } else {
        window.history.replaceState({ view: "home" }, "", url.toString());
      }
    }
  } catch (e) {}

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Abre una carrera específica y oculta el menú de inicio.
 */
function openPlanView(planId, pushHistory = true) {
  if (planId && plans.some(p => p.id === planId)) {
    activePlanId = planId;
  }
  currentView = "plan";
  document.body.classList.remove("view-home");
  document.getElementById("homeContainer").classList.add("hidden");
  renderActivePlan();

  try {
    const url = new URL(window.location.href);
    url.searchParams.set("plan", activePlanId);
    if (pushHistory) {
      window.history.pushState({ view: "plan", planId: activePlanId }, "", url.toString());
    } else {
      window.history.replaceState({ view: "plan", planId: activePlanId }, "", url.toString());
    }
  } catch (e) {}

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Renderiza la pantalla de inicio con buscador, filtros, tarjetas activas
 * y una sección separada para Archivo / Planes Históricos.
 */
function renderHomeView() {
  const container = document.getElementById("homeContainer");
  if (!container) return;

  const normQuery = (homeSearchQuery || "").trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const matchesQuery = (p) => {
    if (!normQuery) return true;
    const haystack = `${p.title} ${p.careerCode || ""} ${p.version || ""} ${p.institution || ""} ${p.subtitle || ""}`
      .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return haystack.includes(normQuery);
  };

  const mainFiltered = plans.filter(p => {
    const st = p.status || "vigente";
    if (homeStatusFilter !== "all" && st !== homeStatusFilter) return false;
    return matchesQuery(p);
  });

  const archivedFiltered = (homeStatusFilter !== "historico" && homeStatusFilter !== "all")
    ? plans.filter(p => p.status === "historico" && matchesQuery(p))
    : [];

  const counts = {
    all: plans.length,
    vigente: plans.filter(p => (p.status || "vigente") === "vigente").length,
    transicion: plans.filter(p => p.status === "transicion").length,
    historico: plans.filter(p => p.status === "historico").length
  };

  const statusLabelMap = {
    all: "en total",
    vigente: "vigentes",
    transicion: "en transición",
    historico: "históricos"
  };

  const filterBtnClass = (key) => homeStatusFilter === key
    ? "px-3 py-1.5 rounded-full text-xs font-bold bg-slate-900 text-white shadow-xs transition"
    : "px-3 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition";

  const buildPlanCardHTML = (p, isArchived = false) => {
    const stInfo = getStatusInfo(p.status);
    const isPinned = favPlans.includes(p.id);
    const favEnfId = favEnfasisMap[p.id];
    const favEnfObj = (favEnfId && p.emphases) ? p.emphases.find(e => e.id === favEnfId) : null;
    const activeCycles = [
      ...(p.cycles || []),
      ...(favEnfObj ? (favEnfObj.cycles || []) : [])
    ];
    const totalCreds = activeCycles.reduce((acc, cyc) => acc + sumCredits(cyc.courses), 0);
    const numCycles = activeCycles.length;
    const numEmphases = (p.emphases || []).length;

    // Calcular si el estudiante ya tiene avance guardado en esta carrera (incluyendo énfasis favorito)
    const statusSets = getCourseStatusSets(p.id);
    let passedCreds = 0;
    activeCycles.forEach(cyc => (cyc.courses || []).forEach(c => {
      passedCreds += getPassedCreditsForCourse(c, statusSets.passed);
    }));
    const pct = totalCreds > 0 ? Math.round((passedCreds / totalCreds) * 100) : 0;
    const hasProgress = passedCreds > 0 || statusSets.enrolled.size > 0;

    const cardTone = isArchived
      ? "bg-slate-50/80 hover:bg-white border-slate-200/90 hover:border-slate-400 opacity-90 hover:opacity-100"
      : "bg-white hover:bg-slate-50/70 border-slate-200 hover:border-slate-400";

    return `
      <div role="button" tabindex="0" onclick="openPlanView('${p.id}')"
        onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPlanView('${p.id}');}"
        class="group text-left cursor-pointer ${cardTone} border rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-start justify-between gap-2 mb-2.5">
            <div class="flex flex-wrap items-center gap-1.5">
              ${p.careerCode ? `<span class="text-[11px] font-mono font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">${p.careerCode}</span>` : ""}
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${stInfo.badgeClass}">${stInfo.label}</span>${p.version ? `<span class="text-[11px] font-semibold text-slate-500">${p.version}</span>` : ""}
            </div>
            <button type="button" onclick="toggleFavPlan('${p.id}', event)"
              class="pin-plan-btn ${isPinned ? "is-pinned" : ""}"
              title="${isPinned ? "Quitar carrera fijada del inicio" : "Fijar carrera en el inicio para acceso rápido"}">
              ${isPinned ? "★" : "☆"}
            </button>
          </div>

          <h3 class="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-blue-700 transition leading-snug">
            ${p.title}
          </h3>
          <p class="text-xs text-slate-500 mt-1 line-clamp-2">
            ${p.institution || "Universidad de Costa Rica"}
          </p>
          ${favEnfObj ? `
            <div class="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100/80 border border-amber-300/80 text-[10.5px] font-bold text-amber-900 max-w-full truncate">
              <span class="truncate">★ ${favEnfObj.title}</span>
            </div>
          ` : ""}
        </div>

        <div class="pt-3 border-t border-slate-100 space-y-2.5">
          ${hasProgress ? `
            <div>
              <div class="flex items-center justify-between text-[11px] mb-1">
                <span class="font-semibold text-emerald-700">Tu avance guardado</span>
                <span class="font-bold text-emerald-800">${passedCreds}/${totalCreds} créd. (${pct}%)</span>
              </div>
              <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-500 rounded-full" style="width:${pct}%"></div>
              </div>
            </div>
          ` : ""}

          <div class="flex items-center justify-between text-xs text-slate-600">
            <div class="flex flex-wrap items-center gap-2 font-medium">
              <span><strong>${totalCreds}</strong> créd.</span>
              <span class="text-slate-300">•</span>
              <span>${numCycles} ciclos</span>${numEmphases > 0 ? `<span class="text-slate-300">•</span><span>${numEmphases} ${numEmphases === 1 ? "bloque lic." : "énfasis"}</span>` : ""}
            </div>
            <span class="text-xs font-bold ${isArchived ? "text-slate-600" : "text-blue-600"} group-hover:translate-x-0.5 transition-transform">
              ${isArchived ? "Consultar →" : "Abrir →"}
            </span>
          </div>
        </div>
      </div>
    `;
  };

  const cardsHTML = mainFiltered.length === 0
    ? `
      <div class="col-span-full bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
        <div class="text-sm font-bold text-slate-800 mb-1">No se encontraron planes de estudio</div>
        <p class="text-xs text-slate-500">Prueba buscando con otro nombre, código de carrera o revisa el Archivo de planes históricos.</p>
      </div>
    `
    : mainFiltered.map(p => buildPlanCardHTML(p, p.status === "historico")).join("");

  const archiveSectionHTML = archivedFiltered.length > 0
    ? `
      <details ${normQuery ? "open" : ""} class="group/arch bg-slate-200/50 border border-slate-300/80 rounded-2xl p-4 sm:p-5 mb-8">
        <summary class="flex flex-wrap items-center justify-between gap-2 cursor-pointer list-none select-none">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-300/80 text-slate-700 text-xs font-bold">📁</span>
            <div>
              <h2 class="text-sm font-extrabold text-slate-800">Archivo · Planes Históricos (Ya no vigentes)</h2>
              <p class="text-[11px] text-slate-500">Planes anteriores conservados únicamente como referencia académica.</p>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-white border border-slate-300 text-[11px] font-bold text-slate-700">
            ${archivedFiltered.length} ${archivedFiltered.length === 1 ? "plan archivado" : "planes archivados"} ▾
          </span>
        </summary>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-300/70">
          ${archivedFiltered.map(p => buildPlanCardHTML(p, true)).join("")}
        </div>
      </details>
    `
    : "";

   const pinnedPlans = favPlans
    .map(id => plans.find(p => p.id === id))
    .filter(Boolean);

  const pinnedSectionHTML = (!normQuery && pinnedPlans.length > 0)
    ? `
      <div class="pinned-home-section">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-2">
            <span class="text-base">⭐</span>
            <div>
              <h2 class="text-sm font-extrabold text-slate-900">Mi Carrera · Acceso Rápido</h2>
              <p class="text-[11px] text-slate-600">Tus planes fijados para entrar directo sin tener que buscarlos.</p>
            </div>
          </div>
          <span class="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[11px] font-bold text-amber-900">
            ${pinnedPlans.length} ${pinnedPlans.length === 1 ? "fijada" : "fijadas"}
          </span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${pinnedPlans.map(p => buildPlanCardHTML(p, p.status === "historico")).join("")}
        </div>
      </div>
    `
    : "";

  container.innerHTML = `
    <!-- Encabezado principal del menú de inicio -->
    <div class="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-9 shadow-lg border border-slate-700/60 mb-6">
      <div class="max-w-3xl">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-slate-200 mb-3">
          Catálogo Interactivo · UCR
        </span>
        <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
          Selecciona tu carrera y visualiza tu plan de estudios
        </h1>
        <p class="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed">
          Consulta requisitos y correquisitos con un clic, marca tus materias aprobadas, calcula tu promedio ponderado de matrícula y OBAS, o descarga tu malla interactiva para usarla sin internet.
        </p>
      </div>

      <!-- Buscador integrado en el inicio -->
      <div class="mt-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div class="relative flex-1 max-w-2xl">
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>
          </svg>
          <input id="homeSearchInput" type="text" value="${(homeSearchQuery || "").replace(/"/g, "&quot;")}"
            placeholder="Buscar por carrera, código (ej. 330212, 420201), escuela o año..."
            class="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
        </div>
      </div>
    </div>

    ${pinnedSectionHTML}

    <!-- Filtros de estado y contador -->
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="setHomeStatusFilter('all')" class="${filterBtnClass('all')}">
          Todos (${counts.all})
        </button>
        <button type="button" onclick="setHomeStatusFilter('vigente')" class="${filterBtnClass('vigente')}">
          Vigentes (${counts.vigente})
        </button>
        <button type="button" onclick="setHomeStatusFilter('transicion')" class="${filterBtnClass('transicion')}">
          En transición (${counts.transicion})
        </button>
        <button type="button" onclick="setHomeStatusFilter('historico')" class="${filterBtnClass('historico')}">
          Históricos (${counts.historico})
        </button>
      </div>
      <span class="text-xs font-semibold text-slate-500">
        Mostrando ${mainFiltered.length} ${statusLabelMap[homeStatusFilter] || "vigentes"} de ${plans.length} en catálogo
      </span>
    </div>

    <!-- Cuadrícula de tarjetas de carreras -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      ${cardsHTML}
    </div>

    <!-- Apartado independiente para planes que ya no están vigentes -->
    ${archiveSectionHTML}

    <!-- Resumen rápido de funciones -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-600">
      <div class="bg-white border border-slate-200 rounded-2xl p-4">
        <div class="font-bold text-slate-900 mb-1">Requisitos y Correquisitos</div>
        <p class="leading-relaxed">Haz clic en cualquier curso dentro de la malla para resaltar qué necesita antes y qué materias te desbloquea.</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-4">
        <div class="font-bold text-slate-900 mb-1">Historial y Ponderado UCR</div>
        <p class="leading-relaxed">Registra tus ciclos reales, notas y cursos perdidos con piso automático de 5.0 y separación para matrícula y OBAS.</p>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-4">
        <div class="font-bold text-slate-900 mb-1">Descarga Interactiva y PDF</div>
        <p class="leading-relaxed">Guarda cualquier carrera como archivo HTML autónomo que sigue siendo interactivo sin conexión o imprímela a PDF.</p>
      </div>
    </div>
  `;

  // Enlazar evento de búsqueda manteniendo el foco y la posición del cursor
  const input = document.getElementById("homeSearchInput");
  if (input) {
    input.addEventListener("input", (e) => {
      homeSearchQuery = e.target.value;
      const pos = e.target.selectionStart;
      renderHomeView();
      const nextInput = document.getElementById("homeSearchInput");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(pos, pos);
      }
    });
  }
}

function setHomeStatusFilter(status) {
  homeStatusFilter = status;
  renderHomeView();
}

/**
 * Cambia el filtro de estado del buscador rápido (#modalSearchPlans),
 * actualiza el resaltado visual del botón activo y vuelve a filtrar resultados.
 */
function setSearchStatusFilter(status) {
  searchStatusFilter = status || "vigente";
  document.querySelectorAll("#modalSearchPlans .status-chip").forEach(btn => {
    const isActive = btn.dataset.status === searchStatusFilter;
    btn.classList.toggle("bg-slate-900", isActive);
    btn.classList.toggle("text-white", isActive);
    btn.classList.toggle("bg-slate-100", !isActive);
    btn.classList.toggle("text-slate-700", !isActive);
    btn.classList.toggle("hover:bg-slate-200", !isActive);
  });
  renderSearchResults();
}

function renderSearchResults() {
  const query = (document.getElementById("planSearchInput").value || "").trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const filtered = plans.filter(p => {
    const st = p.status || "vigente";
    if (searchStatusFilter !== "all" && st !== searchStatusFilter) return false;
    if (!query) return true;
    const haystack = `${p.title} ${p.careerCode || ""} ${p.version || ""} ${p.institution || ""} ${p.subtitle || ""}`
      .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return haystack.includes(query);
  });

  document.getElementById("searchResultCount").textContent = `${filtered.length} ${filtered.length === 1 ? "plan" : "planes"}`;
  const container = document.getElementById("planSearchResults");

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="py-10 text-center text-sm text-slate-500">
        No se encontraron planes de estudio con ese criterio.
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const stInfo = getStatusInfo(p.status);
    const isCurrent = p.id === activePlanId;
    const totalCreds = (p.cycles || []).reduce((acc, cyc) => acc + sumCredits(cyc.courses), 0);
    return `
      <button type="button" onclick="selectPlanFromSearch('${p.id}')"
        class="w-full text-left p-3 rounded-xl transition flex items-start justify-between gap-3 ${isCurrent ? "bg-blue-50/80 ring-1 ring-blue-300" : "hover:bg-slate-50"}">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5 mb-1">
            ${p.careerCode ? `<span class="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">${p.careerCode}</span>` : ""}
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${stInfo.badgeClass}">${stInfo.label}</span>
            ${p.version ? `<span class="text-[11px] font-semibold text-slate-600">${p.version}</span>` : ""}
          </div>
          <div class="text-sm font-bold text-slate-900 leading-snug">${p.title}</div>
          <div class="text-xs text-slate-500 truncate mt-0.5">${p.institution || ""}</div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-xs font-bold text-slate-700">${totalCreds} créd.</div>
          ${isCurrent ? `<span class="text-[10px] font-bold text-blue-600">Activo</span>` : ""}
        </div>
      </button>
    `;
  }).join("");
}

function selectPlanFromSearch(planId) {
  closeModal("modalSearchPlans");
  openPlanView(planId);
}

function updateVersionBanner(plan) {
  const banner = document.getElementById("versionAlertBanner");
  const textEl = document.getElementById("versionAlertText");
  const goBtn = document.getElementById("btnGoToCurrentVersion");

  if (!plan || plan.status === "vigente") {
    banner.classList.add("hidden");
    return;
  }

  const isTrans = plan.status === "transicion";
  banner.className = `mt-3 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs border ${
    isTrans ? "bg-amber-50 border-amber-200 text-amber-900" : "bg-slate-200/70 border-slate-300 text-slate-800"
  }`;

  textEl.innerHTML = isTrans
    ? `<strong>Plan en transición (${plan.version || "versión anterior"}):</strong> Este plan sigue activo para estudiantes regulares, pero podría existir una versión más reciente para nuevo ingreso.`
    : `<strong>Plan histórico (${plan.version || "versión anterior"}):</strong> Este plan se mantiene solo como referencia y ya no está vigente.`;

  const newerPlan = plan.nextPlanId
    ? plans.find(p => p.id === plan.nextPlanId)
    : (plan.careerCode
        ? plans.find(p => p.id !== plan.id && p.careerCode === plan.careerCode && p.status === "vigente")
        : null);

  const simBtn = document.getElementById("btnSimulateTransition");
  if (newerPlan) {
    goBtn.classList.remove("hidden");
    goBtn.onclick = () => {
      openPlanView(newerPlan.id);
      showToast(`Cambiado a la versión vigente (${newerPlan.version}).`);
    };
    if (simBtn) {
      simBtn.classList.toggle("hidden", plan.status !== "transicion");
      simBtn.onclick = () => openTransitionSimulator(plan, newerPlan);
    }
  } else {
    goBtn.classList.add("hidden");
    if (simBtn) simBtn.classList.add("hidden");
  }
}

function renderActivePlan() {
  const plan = getActivePlan();
  if (!plan) return;

  renderPlanSelector();
  updateVersionBanner(plan);
  clearHighlights();

  const statusSets = getCourseStatusSets(plan.id);
  const totalCommonCredits = (plan.cycles || []).reduce((acc, cyc) => acc + sumCredits(cyc.courses), 0);
  const stInfo = getStatusInfo(plan.status);

  const hasEquiv = JSON.stringify(plan).includes('"equiv":');
  document.getElementById("btnToggleEquiv").classList.toggle("hidden", !hasEquiv);

  const enfWrap = document.getElementById("enfasisFilterWrap");
  const enfSel = document.getElementById("enfasisFilter");
  if (plan.emphases && plan.emphases.length > 0) {
    enfWrap.classList.remove("hidden");
    enfWrap.classList.add("flex");
    const isSamePlan = enfSel.dataset.planId === plan.id;
    const prevVal = isSamePlan ? (enfSel.value || "all") : (favEnfasisMap[plan.id] || "all");
    enfSel.dataset.planId = plan.id;
    enfSel.innerHTML = `<option value="all">Todos los énfasis (${plan.emphases.length})</option>` +
      plan.emphases.map(e => `<option value="${e.id}">${e.title}</option>`).join("");
    enfSel.value = [...enfSel.options].some(o => o.value === prevVal) ? prevVal : "all";
    syncFavEnfasisButton(plan);
  } else {
    enfSel.dataset.planId = "";
    enfWrap.classList.add("hidden");
    enfWrap.classList.remove("flex");
  }


  // Calcular créditos dinámicos según el énfasis seleccionado
  const selectedEnfId = (plan.emphases && plan.emphases.length > 0) ? (enfSel.value || "all") : "all";
  const selectedEnfObj = selectedEnfId !== "all"
    ? (plan.emphases || []).find(e => e.id === selectedEnfId)
    : null;
  const selectedEnfCredits = selectedEnfObj
    ? (selectedEnfObj.cycles || []).reduce((acc, cyc) => acc + sumCredits(cyc.courses), 0)
    : 0;
  const totalDisplayedCredits = totalCommonCredits + selectedEnfCredits;
  const creditsMetaHTML = selectedEnfObj
    ? `<span><strong>Créditos totales:</strong> ${totalDisplayedCredits} <span class="text-slate-500">(${totalCommonCredits} común + ${selectedEnfCredits} énfasis)</span></span>`
    : ((plan.emphases && plan.emphases.length > 0)
        ? `<span><strong>Créditos bloque común:</strong> ${totalCommonCredits}</span>`
        : `<span><strong>Créditos totales:</strong> ${totalCommonCredits}</span>`);

  let html = `
    <section class="sheet">
      <header class="doc-header">
        <div class="inst">${plan.institution || "Universidad de Costa Rica"}</div>
        <h1>${plan.title}</h1>
        <div class="meta">
          ${plan.careerCode ? `<span><strong>Código:</strong> ${plan.careerCode}</span>` : ""}
          ${plan.version ? `<span><strong>Versión:</strong> ${plan.version}</span>` : ""}
          <span class="px-2 py-0.5 rounded-full border text-[11px] font-bold ${stInfo.badgeClass}">${stInfo.label}</span>
          ${plan.subtitle ? `<span>${plan.subtitle}</span>` : ""}
          ${creditsMetaHTML}
        </div>
      </header>

      <div class="sheet-scroll-wrap">
        <div class="grid-top-labels">
          <div></div>
          <div></div>
          <div class="credits-col-title"># créditos<br/>por ciclo</div>
        </div>

        ${(plan.cycles || []).map((cyc, idx) => buildCycleRowHTML(cyc, "common", -1, idx, statusSets)).join("")}
      </div>


      <div class="edit-only-block mt-4 text-center">
        <button type="button" onclick="addNewCycle('common', -1)" class="px-4 py-2 rounded-lg border-2 border-dashed border-blue-400 text-blue-700 hover:bg-blue-50 text-xs font-bold">
          + Agregar Ciclo ${(ROMAN_NUMERALS[(plan.cycles || []).length] || ((plan.cycles || []).length + 1))}
        </button>
      </div>

      <footer class="footnotes">
        <p><strong>Lectura de flechas:</strong> Las siglas en negro indican <strong>requisitos</strong> previos. Las etiquetas en azul <span class="co-badge">CO:</span> indican <strong>correquisitos</strong>.</p>
        ${(plan.footnotes || []).map(f => `<p>${f}</p>`).join("")}
      </footer>
    </section>
  `;

  if (plan.emphases && plan.emphases.length > 0) {
    const selectedEnf = enfSel.value || "all";
    html += `
      <section class="sheet">
        <header class="doc-header">
          <div class="inst">${plan.institution || ""}</div>
          <h1>Énfasis / Licenciatura</h1>
        </header>
        ${plan.emphases.map((enf, eIdx) => {
          const enfCreds = (enf.cycles || []).reduce((a, c) => a + sumCredits(c.courses), 0);
          const displayStyle = (selectedEnf === "all" || selectedEnf === enf.id) ? "block" : "none";
          return `
            <div class="enfasis-block mb-6" data-enfasis="${enf.id}" style="display:${displayStyle}">
              <div class="section-banner">
                <h2>${enf.title}</h2>
                <span>Total énfasis: ${enfCreds} créditos</span>
              </div>
              <div class="sheet-scroll-wrap">
                <div class="grid-top-labels">
                  <div></div>
                  <div></div>
                  <div class="credits-col-title"># créditos<br/>por ciclo</div>
                </div>
                ${(enf.cycles || []).map((cyc, cIdx) => buildCycleRowHTML(cyc, "emphasis", eIdx, cIdx, statusSets)).join("")}
              </div>
              ${(enf.footnotes && enf.footnotes.length > 0) ? `
                <div class="block-footnotes">
                  ${enf.footnotes.map(f => `<p>${f}</p>`).join("")}
                </div>
              ` : ""}
              
            </div>
          `;
        }).join("")}
      </section>
    `;
  }

  if (plan.optatives && plan.optatives.length > 0) {
    const normLookup = buildNormalizedCourseLookup();
    const passedNorm = new Set(Array.from(statusSets.passed).map(normalizeCodeKey));

    const renderReqChip = (rawCode, isCo = false) => {
      const nk = normalizeCodeKey(rawCode);
      const entry = normLookup.get(nk);
      const courseName = entry ? (entry.isSplit ? entry.mainName : entry.name) : "";
      const isMet = entry && entry.isSplit
        ? (passedNorm.has(normalizeCodeKey(entry.mainCode)) && passedNorm.has(normalizeCodeKey(entry.labCode)))
        : passedNorm.has(nk);
      const chipCls = isMet ? "is-met" : (isCo ? "is-co" : "");
      const prefix = isMet ? "✓ " : (isCo ? "CO: " : "↳ ");
      const safeCode = rawCode.replace(/'/g, "\\'");
      return `<button type="button" onclick="jumpToCourseInGrid('${safeCode}')" class="opt-req-chip ${chipCls}" title="Clic para ubicar ${rawCode} en la malla">${prefix}<strong>${rawCode}</strong>${courseName ? ` · ${courseName}` : ""}</button>`;
    };

    html += `
      <section class="sheet">
        <header class="doc-header">
          <div class="inst">${plan.institution || ""}</div>
          <h1>${plan.optativesTitle || "Cursos Optativos"}</h1>
          <p class="text-[11px] text-slate-500 mt-1">Haz clic en cualquier curso requisito para ubicarlo y resaltarlo directamente en la malla.</p>
        </header>
        <div class="optativos-grid">
          ${plan.optatives.map(opt => {
            const { reqCodes, coCodes } = parseOptativeReqsAndCos(opt);
            const cleanName = (opt.name || "").replace(/\s*\(CO:\s*[^)]+\)/i, "");
            const chipsHTML = (reqCodes.length === 0 && coCodes.length === 0)
              ? `<span class="text-[10.5px] text-emerald-700 font-semibold italic">Sin requisitos</span>`
              : `<div class="flex flex-wrap items-center mt-1">
                  ${reqCodes.map(rc => renderReqChip(rc, false)).join("")}
                  ${coCodes.map(cc => renderReqChip(cc, true)).join("")}
                </div>`;
            return `
              <div class="opt-item">
                <div><strong class="text-slate-900">${opt.code}</strong> ${cleanName}</div>
                ${chipsHTML}
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  document.getElementById("planContainer").innerHTML = html;
  attachCourseClickHandlers();
  updateProgressUI();
  if (clickMode === "history") {
    renderHistoryView();
  } else if (clickMode === "planner") {
    renderPlannerView();
  }
}

/* =========================================================================
   4B. HISTORIAL ACADÉMICO Y CALCULADORA DE PONDERADO UCR (Matrícula y OBAS)
   ========================================================================= */
function getMatriculaTargetInfo(term, year) {
  const y = Number(year);
  if (term === "I") {
    return {
      badge: `Sirve para matrícula: I Ciclo ${y + 1}`,
      detail: `Según la normativa UCR (ciclo lectivo ordinario tras anterior), este promedio define tu cita de matrícula del I Ciclo ${y + 1}. Si cursaste III Ciclo (Verano) ${y - 1}, sus cursos se ponderan junto con este ciclo.`
    };
  }
  if (term === "II") {
    return {
      badge: `Sirve para matrícula: II Ciclo ${y + 1} y Verano ${y + 1}`,
      detail: `Este promedio define tu cita de matrícula para el II Ciclo ${y + 1} y también se reutiliza para la matrícula del III Ciclo (Verano) ${y + 1}.`
    };
  }
  return {
    badge: `Se pondera con I Ciclo ${y + 1} (Matrícula I Ciclo ${y + 2})`,
    detail: `Las notas del III Ciclo (Verano) ${y} no generan una cita por sí solas; la UCR las pondera junto con las del I Ciclo ${y + 1} para calcular tu promedio de matrícula del I Ciclo ${y + 2}.`
  };
}

function calculateCourseListAverages(courses) {
  let matNum = 0, matDen = 0;
  let obasNum = 0, obasDen = 0;
  let realNum = 0, realDen = 0;
  let credEnrolled = 0, credPassed = 0, credFailed = 0;

  (courses || []).forEach(c => {
    const cred = Number(c.cred) || 0;
    if (c.status !== "retirado") credEnrolled += cred;
    if (c.status === "aprobado") credPassed += cred;
    if (c.status === "reprobado") credFailed += cred;

    const hasGrade = c.grade !== "" && c.grade !== null && c.grade !== undefined && !isNaN(Number(c.grade));
    if (!hasGrade || cred <= 0 || c.status === "retirado") return;

    const rawGrade = Math.max(0, Math.min(10, Number(c.grade)));
    const flooredGrade = rawGrade < 5.0 ? 5.0 : rawGrade;

    realNum += rawGrade * cred;
    realDen += cred;

    if (!c.noPondMatricula) {
      matNum += flooredGrade * cred;
      matDen += cred;
    }
    if (!c.noPondObas) {
      obasNum += flooredGrade * cred;
      obasDen += cred;
    }
  });

  return {
    matriculaAvg: matDen > 0 ? matNum / matDen : null,
    matCredits: matDen,
    obasAvg: obasDen > 0 ? obasNum / obasDen : null,
    obasCredits: obasDen,
    realAvg: realDen > 0 ? realNum / realDen : null,
    credEnrolled,
    credPassed,
    credFailed
  };
}

function getAllCoursesOfPlan(plan) {
  const list = [];
  const pushCourse = (group, c) => {
    const splitInfo = parseSplitCourse(c);
    if (splitInfo) {
      list.push({ group, code: splitInfo.mainCode, name: splitInfo.mainName, cred: splitInfo.mainCred });
      list.push({ group, code: splitInfo.labCode, name: splitInfo.labName, cred: splitInfo.labCred });
    } else {
      list.push({ group, ...c });
    }
  };
  (plan.cycles || []).forEach(cyc => {
    (cyc.courses || []).forEach(c => pushCourse(`Bloque Común · Ciclo ${cyc.roman}`, c));
  });
  (plan.emphases || []).forEach(enf => {
    (enf.cycles || []).forEach(cyc => {
      (cyc.courses || []).forEach(c => pushCourse(`${enf.title} · Ciclo ${cyc.roman}`, c));
    });
  });
  return list;
}

function addHistoryCycle() {
  const plan = getActivePlan();
  const term = document.getElementById("newHistTerm").value;
  const year = parseInt(document.getElementById("newHistYear").value, 10) || new Date().getFullYear();

  if (!historyMap[plan.id]) historyMap[plan.id] = [];
  const exists = historyMap[plan.id].some(c => c.term === term && Number(c.year) === year);
  if (exists) {
    showToast(`El ${term} Ciclo ${year} ya existe en tu historial.`);
    return;
  }

  historyMap[plan.id].push({
    id: `hc_${term}_${year}_${Date.now()}`,
    term,
    year,
    courses: []
  });
  saveHistory();
  renderHistoryView();
  showToast(`${term} Ciclo ${year} agregado a tu historial.`);
}

function deleteHistoryCycle(cycleId) {
  const plan = getActivePlan();
  askConfirm("Eliminar ciclo del historial", "¿Deseas eliminar este ciclo y todos sus cursos registrados?", () => {
    historyMap[plan.id] = (historyMap[plan.id] || []).filter(c => c.id !== cycleId);
    saveHistory();
    renderActivePlan();
    showToast("Ciclo eliminado del historial.");
  });
}

function openAddHistoryCourseModal(cycleId) {
  activeHistoryCycleId = cycleId;
  const plan = getActivePlan();
  const cyc = (historyMap[plan.id] || []).find(c => c.id === cycleId);
  if (!cyc) return;

  document.getElementById("modalHistCourseTitle").textContent = `Agregar curso al ${cyc.term} Ciclo ${cyc.year}`;
  const sel = document.getElementById("histPlanCourseSelect");
  const allCourses = getAllCoursesOfPlan(plan);
  sel.innerHTML = `<option value="">-- Elegir curso de la malla (o escribir abajo) --</option>` +
    allCourses.map((c, i) => `<option value="${i}">[${c.code}] ${c.name} (${c.cred} créd.) — ${c.group}</option>`).join("");

  sel.onchange = () => {
    const idx = sel.value;
    if (idx === "") return;
    const picked = allCourses[Number(idx)];
    document.getElementById("hcCode").value = picked.code;
    document.getElementById("hcName").value = picked.name;
    document.getElementById("hcCred").value = picked.cred;
    document.getElementById("hcNoObas").checked = Number(picked.cred) === 0;
    document.getElementById("hcNoMat").checked = Number(picked.cred) === 0;
  };

  document.getElementById("hcCode").value = "";
  document.getElementById("hcName").value = "";
  document.getElementById("hcCred").value = 3;
  document.getElementById("hcStatus").value = "matriculado";
  document.getElementById("hcGrade").value = "";
  document.getElementById("hcNoObas").checked = false;
  document.getElementById("hcNoMat").checked = false;

  openModal("modalAddHistoryCourse");
}

function updateHistoryCourseField(cycleId, courseIdx, field, value) {
  const plan = getActivePlan();
  const cyc = (historyMap[plan.id] || []).find(c => c.id === cycleId);
  if (!cyc || !cyc.courses[courseIdx]) return;
  const item = cyc.courses[courseIdx];

  if (field === "grade") {
    item.grade = value === "" ? "" : Number(value);
    if (item.grade !== "" && !isNaN(item.grade) && item.status === "matriculado") {
      item.status = item.grade >= 7.0 ? "aprobado" : "reprobado";
    }
  } else if (field === "cred") {
    item.cred = Math.max(0, Number(value) || 0);
  } else {
    item[field] = value;
  }

  saveHistory();
  renderHistoryView();
  updateProgressUI();
}

function removeHistoryCourse(cycleId, courseIdx) {
  const plan = getActivePlan();
  const cyc = (historyMap[plan.id] || []).find(c => c.id === cycleId);
  if (!cyc) return;
  cyc.courses.splice(courseIdx, 1);
  saveHistory();
  renderActivePlan();
}

function renderHistoryView() {
  const plan = getActivePlan();
  const container = document.getElementById("historyContainer");
  const rawCycles = (historyMap[plan.id] || []).slice().sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    const order = { III: 3, II: 2, I: 1 };
    return (order[b.term] || 0) - (order[a.term] || 0);
  });

  const statusSets = getCourseStatusSets(plan.id);
  const enfSel = document.getElementById("enfasisFilter");
  const selectedEnfId = (plan.emphases && plan.emphases.length > 0 && enfSel) ? (enfSel.value || "all") : "all";
  const selectedEnfObj = selectedEnfId !== "all"
    ? (plan.emphases || []).find(e => e.id === selectedEnfId)
    : null;
  const activeCyclesForProgress = [
    ...(plan.cycles || []),
    ...(selectedEnfObj ? (selectedEnfObj.cycles || []) : [])
  ];
  const totalPlanCreds = activeCyclesForProgress.reduce((acc, cyc) => acc + sumCredits(cyc.courses), 0);
  let passedCreds = 0;
  activeCyclesForProgress.forEach(cyc => (cyc.courses || []).forEach(c => {
    passedCreds += getPassedCreditsForCourse(c, statusSets.passed);
  }));

  const allHistCourses = rawCycles.flatMap(c => c.courses || []);
  const globalStats = calculateCourseListAverages(allHistCourses);
  const currentYear = new Date().getFullYear();

  const cyclesHTML = rawCycles.length === 0
    ? `
      <div class="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
        <div class="text-base font-bold text-slate-800 mb-1">Aún no has registrado ciclos en tu historial</div>
        <p class="text-xs text-slate-500 max-w-lg mx-auto mb-4">
          Agrega tu primer ciclo arriba (por ejemplo <strong>I Ciclo ${currentYear}</strong>) para llevar el control real de los cursos que matriculaste, los que perdiste y calcular tu promedio ponderado de matrícula y OBAS.
        </p>
      </div>
    `
    : rawCycles.map(cyc => {
        const target = getMatriculaTargetInfo(cyc.term, cyc.year);
        const stats = calculateCourseListAverages(cyc.courses);

        let combinedBanner = "";
        if (cyc.term === "I") {
          const prevSummer = rawCycles.find(x => x.term === "III" && Number(x.year) === Number(cyc.year) - 1);
          if (prevSummer && prevSummer.courses.length > 0) {
            const combStats = calculateCourseListAverages([...(cyc.courses || []), ...(prevSummer.courses || [])]);
            if (combStats.matriculaAvg !== null) {
              combinedBanner = `
                <div class="mt-2 px-3 py-2 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 flex flex-wrap items-center justify-between gap-2">
                  <span><strong>Ponderado combinado oficial (I Ciclo ${cyc.year} + Verano ${cyc.year - 1}):</strong></span>
                  <span class="font-extrabold text-sm text-indigo-700">${combStats.matriculaAvg.toFixed(2)}</span>
                </div>
              `;
            }
          }
        }

        const rowsHTML = (cyc.courses || []).length === 0
          ? `<tr><td colspan="7" class="py-5 text-center text-xs text-slate-400">Sin cursos registrados en este ciclo. Haz clic en "+ Agregar curso".</td></tr>`
          : cyc.courses.map((c, idx) => {
              const hasGrade = c.grade !== "" && c.grade !== null && c.grade !== undefined && !isNaN(Number(c.grade));
              const floorApplied = hasGrade && Number(c.grade) < 5.0 && c.status !== "retirado" && Number(c.cred) > 0;
              const statusColors = {
                matriculado: "bg-blue-50 text-blue-800 border-blue-200",
                aprobado: "bg-emerald-50 text-emerald-800 border-emerald-200",
                reprobado: "bg-red-50 text-red-800 border-red-200",
                retirado: "bg-slate-100 text-slate-600 border-slate-300"
              };
              return `
                <tr class="border-b border-slate-100 hover:bg-slate-50/70">
                  <td class="py-2.5 px-2 font-mono text-xs font-bold text-slate-800 whitespace-nowrap">${c.code}</td>
                  <td class="py-2.5 px-2 text-xs text-slate-800 font-medium">${c.name}</td>
                  <td class="py-2.5 px-2 text-center">
                    <input type="number" min="0" max="20" value="${c.cred}"
                      onchange="updateHistoryCourseField('${cyc.id}', ${idx}, 'cred', this.value)"
                      class="w-14 text-center border border-slate-300 rounded-md py-1 text-xs font-semibold" />
                  </td>
                  <td class="py-2.5 px-2">
                    <select onchange="updateHistoryCourseField('${cyc.id}', ${idx}, 'status', this.value)"
                      class="text-xs font-semibold rounded-md border px-2 py-1 ${statusColors[c.status] || ''}">
                      <option value="matriculado" ${c.status === "matriculado" ? "selected" : ""}>Matriculado</option>
                      <option value="aprobado" ${c.status === "aprobado" ? "selected" : ""}>Aprobado</option>
                      <option value="reprobado" ${c.status === "reprobado" ? "selected" : ""}>Perdido</option>
                      <option value="retirado" ${c.status === "retirado" ? "selected" : ""}>Retirado</option>
                    </select>
                  </td>
                  <td class="py-2.5 px-2">
                    <div class="flex items-center gap-1.5">
                      <input type="number" min="0" max="10" step="0.5" placeholder="—"
                        value="${hasGrade ? c.grade : ""}"
                        onchange="updateHistoryCourseField('${cyc.id}', ${idx}, 'grade', this.value)"
                        class="w-16 text-center border border-slate-300 rounded-md py-1 text-xs font-bold" />
                      ${floorApplied ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 whitespace-nowrap" title="En la UCR las notas menores a 5.0 cuentan como 5.0 en el ponderado">→ 5.0</span>` : ""}
                    </div>
                  </td>
                  <td class="py-2.5 px-2 text-center">
                    <div class="flex flex-col sm:flex-row items-center justify-center gap-2 text-[11px] text-slate-600">
                      <label class="inline-flex items-center gap-1 cursor-pointer" title="Excluir del cálculo de OBAS / Becas">
                        <input type="checkbox" ${c.noPondObas ? "checked" : ""}
                          onchange="updateHistoryCourseField('${cyc.id}', ${idx}, 'noPondObas', this.checked)" />
                        <span>No OBAS</span>
                      </label>
                      <label class="inline-flex items-center gap-1 cursor-pointer" title="Excluir del ponderado de Matrícula">
                        <input type="checkbox" ${c.noPondMatricula ? "checked" : ""}
                          onchange="updateHistoryCourseField('${cyc.id}', ${idx}, 'noPondMatricula', this.checked)" />
                        <span>No Matr.</span>
                      </label>
                    </div>
                  </td>
                  <td class="py-2.5 px-2 text-right">
                    <button type="button" onclick="removeHistoryCourse('${cyc.id}', ${idx})"
                      class="text-slate-400 hover:text-red-600 text-xs font-bold px-1.5" title="Quitar curso">✕</button>
                  </td>
                </tr>
              `;
            }).join("");

        return `
          <div class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden mb-5">
            <div class="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="flex flex-wrap items-center gap-2">
                  <h3 class="text-sm font-extrabold text-slate-900">${cyc.term} Ciclo ${cyc.year}</h3>
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                    ${target.badge}
                  </span>
                </div>
                <p class="text-[11px] text-slate-500 mt-1">${target.detail}</p>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" onclick="openAddHistoryCourseModal('${cyc.id}')"
                  class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition">
                  + Agregar curso
                </button>
                <button type="button" onclick="deleteHistoryCycle('${cyc.id}')"
                  class="px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-red-50 hover:text-red-700 hover:border-red-200 text-xs font-semibold text-slate-600 transition">
                  Eliminar
                </button>
              </div>
            </div>

            <div class="overflow-x-auto px-4 py-2">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                    <th class="py-2 px-2">Sigla</th>
                    <th class="py-2 px-2">Curso</th>
                    <th class="py-2 px-2 text-center">Créd.</th>
                    <th class="py-2 px-2">Estado</th>
                    <th class="py-2 px-2">Nota Final</th>
                    <th class="py-2 px-2 text-center">Exclusiones</th>
                    <th class="py-2 px-2 text-right"></th>
                  </tr>
                </thead>
                <tbody>${rowsHTML}</tbody>
              </table>
            </div>

            <div class="px-5 py-3.5 bg-slate-50/80 border-t border-slate-200">
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                  <div class="text-[11px] text-slate-500 font-semibold">Ponderado Matrícula</div>
                  <div class="text-lg font-extrabold text-slate-900 mt-0.5">${stats.matriculaAvg !== null ? stats.matriculaAvg.toFixed(2) : "—"}</div>
                  <div class="text-[10px] text-slate-500">Con piso 5.0 · ${stats.matCredits} créd.</div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                  <div class="text-[11px] text-slate-500 font-semibold">Ponderado OBAS (Becas)</div>
                  <div class="text-lg font-extrabold text-emerald-700 mt-0.5">${stats.obasAvg !== null ? stats.obasAvg.toFixed(2) : "—"}</div>
                  <div class="text-[10px] text-slate-500">Con piso 5.0 · ${stats.obasCredits} créd.</div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                  <div class="text-[11px] text-slate-500 font-semibold">Promedio Real (sin piso)</div>
                  <div class="text-lg font-extrabold text-slate-700 mt-0.5">${stats.realAvg !== null ? stats.realAvg.toFixed(2) : "—"}</div>
                  <div class="text-[10px] text-slate-500">Nota exacta sin ajuste a 5.0</div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                  <div class="text-[11px] text-slate-500 font-semibold">Carga del Ciclo</div>
                  <div class="text-sm font-bold text-slate-800 mt-1">
                    <span class="text-emerald-700">${stats.credPassed} aprob.</span> ·
                    <span class="text-red-600">${stats.credFailed} perd.</span>
                  </div>
                  <div class="text-[10px] text-slate-500">${stats.credEnrolled} créd. matriculados</div>
                </div>
              </div>
              ${combinedBanner}
            </div>
          </div>
        `;
      }).join("");

  container.innerHTML = `
    <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-5">
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 mb-4">
        <div>
          <h2 class="text-lg font-extrabold text-slate-900">Mi Historial Académico y Ponderado (UCR)</h2>
          <p class="text-xs text-slate-600 mt-0.5">
            Lleva tu propio ritmo ciclo por ciclo para <strong>${plan.title}</strong>. Los cursos aprobados, en curso y perdidos también se reflejan automáticamente en la malla visual.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2">
          <select id="newHistTerm" class="text-xs font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white">
            <option value="I">I Ciclo</option>
            <option value="II">II Ciclo</option>
            <option value="III">III Ciclo (Verano)</option>
          </select>
          <input id="newHistYear" type="number" min="2015" max="2040" value="${currentYear}" class="w-20 text-xs font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white" />
          <button type="button" onclick="addHistoryCycle()" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition">
            + Agregar Ciclo
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          <div class="text-emerald-800 font-semibold">Avance en la Malla</div>
          <div class="text-xl font-extrabold text-emerald-900 mt-0.5">${passedCreds} / ${totalPlanCreds} créd.</div>
          <div class="text-[11px] text-emerald-700">${totalPlanCreds ? Math.round((passedCreds / totalPlanCreds) * 100) : 0}% completado</div>
        </div>
        <div class="bg-blue-50 border border-blue-200 rounded-xl p-3">
          <div class="text-blue-800 font-semibold">En Curso / Perdidos</div>
          <div class="text-xl font-extrabold text-blue-900 mt-0.5">${statusSets.enrolled.size} / ${statusSets.failed.size}</div>
          <div class="text-[11px] text-blue-700">Cursos matriculados / por repetir</div>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div class="text-slate-600 font-semibold">Ponderado Acumulado (Matr.)</div>
          <div class="text-xl font-extrabold text-slate-900 mt-0.5">${globalStats.matriculaAvg !== null ? globalStats.matriculaAvg.toFixed(2) : "—"}</div>
          <div class="text-[11px] text-slate-500">Todos los ciclos registrados</div>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div class="text-slate-600 font-semibold">Ponderado Acumulado (OBAS)</div>
          <div class="text-xl font-extrabold text-emerald-700 mt-0.5">${globalStats.obasAvg !== null ? globalStats.obasAvg.toFixed(2) : "—"}</div>
          <div class="text-[11px] text-slate-500">Solo cursos ponderables OBAS</div>
        </div>
      </div>
    </div>

    ${cyclesHTML}

    <div class="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 leading-relaxed">
      <strong>Referencia de normativa UCR aplicada en el cálculo:</strong>
      <ul class="list-disc ml-5 mt-1 space-y-0.5">
        <li><strong>Nota mínima de 5.0:</strong> Según el Reglamento de Régimen Académico Estudiantil, cualquier calificación inferior a 5.0 se toma como <strong>5.0</strong> únicamente para el cálculo del promedio ponderado.</li>
        <li><strong>Ciclo de vigencia para matrícula:</strong> El promedio del <strong>I Ciclo</strong> se usa para matricular el <strong>I Ciclo del año siguiente</strong>; el del <strong>II Ciclo</strong> se usa para el <strong>II Ciclo y III Ciclo (Verano) del año siguiente</strong>; y los cursos de <strong>Verano</strong> se ponderan junto con el <strong>I Ciclo siguiente</strong>.</li>
        <li><strong>OBAS (Becas):</strong> Puedes marcar individualmente cursos como <em>No OBAS</em> (por ejemplo, cursos fuera de plan o con 0 créditos) para ver por separado tu promedio de beca.</li>
      </ul>
    </div>
  `;
}

/* =========================================================================
   4C. PLANIFICADOR DE MATRÍCULA Y HORARIOS (Por grupos y sin choques)
   ========================================================================= */
const PLANNER_DAYS = [
  { key: "L", label: "Lunes", short: "L" },
  { key: "K", label: "Martes", short: "K" },
  { key: "M", label: "Miércoles", short: "M" },
  { key: "J", label: "Jueves", short: "J" },
  { key: "V", label: "Viernes", short: "V" },
  { key: "S", label: "Sábado", short: "S" }
];

const PLANNER_COLORS = [
  { bg: "bg-blue-100", border: "border-blue-400", text: "text-blue-900", dot: "bg-blue-500" },
  { bg: "bg-emerald-100", border: "border-emerald-400", text: "text-emerald-900", dot: "bg-emerald-500" },
  { bg: "bg-violet-100", border: "border-violet-400", text: "text-violet-900", dot: "bg-violet-500" },
  { bg: "bg-amber-100", border: "border-amber-400", text: "text-amber-900", dot: "bg-amber-500" },
  { bg: "bg-rose-100", border: "border-rose-400", text: "text-rose-900", dot: "bg-rose-500" },
  { bg: "bg-cyan-100", border: "border-cyan-400", text: "text-cyan-900", dot: "bg-cyan-500" },
  { bg: "bg-fuchsia-100", border: "border-fuchsia-400", text: "text-fuchsia-900", dot: "bg-fuchsia-500" },
  { bg: "bg-lime-100", border: "border-lime-400", text: "text-lime-900", dot: "bg-lime-500" }
];

function getPlannerState(planId) {
  if (!plannerMap[planId]) {
    plannerMap[planId] = {
      assumeEnrolledPassed: true,
      selectedCourses: []
    };
  }
  return plannerMap[planId];
}

/**
 * Determina los cursos disponibles para matricular en el próximo semestre
 * a partir de los aprobados y (opcionalmente) asumiendo aprobados los que están en curso.
 */

    function isOptativePlaceholder(course) {
  const code = (course.code || "").toUpperCase();
  const name = (course.name || "").toLowerCase();
  return /^(?:OPT\d*|OPT-|IE-OPT)/i.test(code) || /\boptativ[oa]\b/i.test(name);
}

function parseOptativeReqsAndCos(opt) {
  const rawReq = (opt.req || "").trim();
  const reqCodes = (!rawReq || /^sin\s+req/i.test(rawReq))
    ? []
    : rawReq.split(/[,;]+/).map(s => s.trim()).filter(Boolean);

  const coCodes = [];
  const coMatch = (opt.name || "").match(/\(CO:\s*([^)]+)\)/i);
  if (coMatch) {
    coMatch[1].split(/[,;]+/).map(s => s.trim()).filter(Boolean).forEach(c => coCodes.push(c));
  }
  return { reqCodes, coCodes };
}

function getMatchingOptativesPool(plan, slotCode, slotName, cycleLabel) {
  const allOpts = plan.optatives || [];
  if (allOpts.length === 0) return [];

  const text = `${slotCode} ${slotName} ${cycleLabel}`;
  let pool = [];

  const blockMatch = text.match(/Bloque\s+([AB])\b/i);
  if (blockMatch) {
    const rx = new RegExp(`Bloque\\s+${blockMatch[1]}\\b`, "i");
    pool = allOpts.filter(o => rx.test(o.name || ""));
  }

  if (pool.length === 0) {
    const cycMatch = text.match(/\b(V|VI|VII|VIII|IX|X)\s*Ciclo\b|Ciclo\s+(V|VI|VII|VIII|IX|X)\b/i);
    const roman = cycMatch ? (cycMatch[1] || cycMatch[2]) : null;
    if (roman) {
      const rx = new RegExp(`\\[${roman}\\s+Ciclo\\b`, "i");
      pool = allOpts.filter(o => rx.test(o.name || ""));
    }
  }

  if (pool.length === 0) {
    if (/microprocesadores/i.test(text)) {
      pool = allOpts.filter(o => /microproc/i.test(o.name || ""));
    } else if (/computadoras/i.test(text)) {
      pool = allOpts.filter(o => /comp/i.test(o.name || ""));
    } else if (/licenciatura/i.test(text)) {
      pool = allOpts.filter(o => /\[Lic\./i.test(o.name || ""));
    } else if (/bachillerato/i.test(text)) {
      pool = allOpts.filter(o => /\[Bach\./i.test(o.name || ""));
    }
  }

  return pool.length > 0 ? pool : allOpts;
}

function buildNormalizedCourseLookup() {
  const rawMap = buildCourseLookupMap();
  const normMap = new Map();
  rawMap.forEach((entry, key) => {
    normMap.set(normalizeCodeKey(key), entry);
  });
  return normMap;
}

function jumpToCourseInGrid(rawCode) {
  const targetNorm = normalizeCodeKey(rawCode);
  if (!targetNorm) return;

  if (clickMode === "history" || clickMode === "planner") {
    const depsBtn = document.getElementById("modeDepsBtn");
    if (depsBtn) depsBtn.click();
  }

  const findPill = () => Array.from(document.querySelectorAll(".course-pill")).find(p =>
    normalizeCodeKey(p.dataset.code) === targetNorm ||
    normalizeCodeKey(p.dataset.labCode) === targetNorm
  );

  let pill = findPill();
  if (pill) {
    const enfBlock = pill.closest(".enfasis-block");
    if (enfBlock && enfBlock.style.display === "none") {
      const enfSel = document.getElementById("enfasisFilter");
      if (enfSel) {
        enfSel.value = "all";
        renderActivePlan();
        pill = findPill();
      }
    }
  }

  if (!pill) {
    showToast(`No se encontró el curso ${rawCode} en la malla actual.`);
    return;
  }

  clearHighlights();
  highlightCourse(pill);
  pill.scrollIntoView({ behavior: "smooth", block: "center" });
}


function getEligibleCoursesForPlanner(plan, assumeEnrolledPassed) {
  const statusSets = getCourseStatusSets(plan.id);
  const effectivePassed = new Set(statusSets.passed);
  if (assumeEnrolledPassed) {
    statusSets.enrolled.forEach(c => effectivePassed.add(c));
  }

  const lookup = buildCourseLookupMap();
  const normLookup = buildNormalizedCourseLookup();
  const enfSel = document.getElementById("enfasisFilter");
  const selectedEnfId = (plan.emphases && plan.emphases.length > 0 && enfSel) ? (enfSel.value || "all") : "all";
  const cyclesToScan = [];

  (plan.cycles || []).forEach(cyc => cyclesToScan.push({ label: `Ciclo ${cyc.roman}`, cyc }));
  if (plan.emphases && plan.emphases.length > 0) {
    plan.emphases.forEach(enf => {
      if (selectedEnfId === "all" || selectedEnfId === enf.id) {
        (enf.cycles || []).forEach(cyc => cyclesToScan.push({ label: `Ciclo ${cyc.roman}`, cyc }));
      }
    });
  }

  const eligible = [];
  const seen = new Set();

  const evaluateCandidate = (code, name, cred, reqs, cos, cycleLabel) => {
    if (!code || seen.has(code)) return;
    seen.add(code);
    if (effectivePassed.has(code)) return;

    let missingCount = 0;
    let unlockedByEnrolled = false;

    (reqs || []).forEach(reqCode => {
      const entry = lookup.get(reqCode);
      if (entry && entry.isSplit) {
        if (!effectivePassed.has(entry.mainCode) || !effectivePassed.has(entry.labCode)) {
          missingCount++;
        } else if (!statusSets.passed.has(entry.mainCode) || !statusSets.passed.has(entry.labCode)) {
          unlockedByEnrolled = true;
        }
      } else {
        if (!effectivePassed.has(reqCode)) {
          missingCount++;
        } else if (!statusSets.passed.has(reqCode)) {
          unlockedByEnrolled = true;
        }
      }
    });

    if (missingCount === 0) {
      eligible.push({
        code,
        name,
        cred: Number(cred) || 0,
        co: (cos || []).filter(c => c && c !== code),
        cycleLabel,
        isRetry: statusSets.failed.has(code),
        isCurrentlyEnrolled: statusSets.enrolled.has(code),
        unlockedByEnrolled
      });
    }
  };

  cyclesToScan.forEach(({ label, cyc }) => {
    (cyc.courses || []).forEach(c => {
      const splitInfo = parseSplitCourse(c);
      if (splitInfo) {
        const mainCos = Array.from(new Set([...(c.co || []), splitInfo.labCode])).filter(x => x !== splitInfo.mainCode);
        const labCos = [splitInfo.mainCode];
        evaluateCandidate(splitInfo.mainCode, splitInfo.mainName, splitInfo.mainCred, c.req, mainCos, label);
        evaluateCandidate(splitInfo.labCode, splitInfo.labName, splitInfo.labCred, c.req, labCos, label);
      } else {
        evaluateCandidate(c.code, c.name, c.cred, c.req, c.co, label);
      }
    });
  });

  // 1. Validación iterativa de correquisitos
  const eligibleSet = new Set(eligible.map(c => c.code));
  let changed = true;
  while (changed) {
    changed = false;
    for (const cand of eligible) {
      if (!eligibleSet.has(cand.code)) continue;
      const allCosAvailable = (cand.co || []).every(coCode => {
        const entry = lookup.get(coCode);
        if (!entry) return true;
        const neededCodes = entry.isSplit ? [entry.mainCode, entry.labCode] : [coCode];
        return neededCodes.every(nc => effectivePassed.has(nc) || eligibleSet.has(nc));
      });
      if (!allCosAvailable) {
        eligibleSet.delete(cand.code);
        changed = true;
      }
    }
  }

  // 2. Validación de optativas: solo habilitar el espacio si al menos una
  //    optativa real de ese bloque cumple con todos sus requisitos y correquisitos.
  const effectivePassedNorm = new Set(Array.from(effectivePassed).map(normalizeCodeKey));
  const eligibleNorm = new Set(Array.from(eligibleSet).map(normalizeCodeKey));

  if (plan.optatives && plan.optatives.length > 0) {
    const isCodeSatisfied = (codeStr, allowParallel) => {
      const nk = normalizeCodeKey(codeStr);
      const entry = normLookup.get(nk);
      if (!entry) return true;
      const needed = entry.isSplit
        ? [normalizeCodeKey(entry.mainCode), normalizeCodeKey(entry.labCode)]
        : [nk];
      return needed.every(k => effectivePassedNorm.has(k) || (allowParallel && eligibleNorm.has(k)));
    };

    for (const cand of eligible) {
      if (!eligibleSet.has(cand.code) || !isOptativePlaceholder(cand)) continue;
      const pool = getMatchingOptativesPool(plan, cand.code, cand.name, cand.cycleLabel);
      if (pool.length === 0) continue;

      const unlockedOpts = pool.filter(opt => {
        const { reqCodes, coCodes } = parseOptativeReqsAndCos(opt);
        const reqsOk = reqCodes.every(rc => isCodeSatisfied(rc, false));
        const cosOk = coCodes.every(cc => isCodeSatisfied(cc, true));
        return reqsOk && cosOk;
      });

      if (unlockedOpts.length === 0) {
        eligibleSet.delete(cand.code);
      } else {
        cand.name = `${cand.name} (${unlockedOpts.length} ${unlockedOpts.length === 1 ? "opción" : "opciones"} habilitadas)`;
      }
    }
  }

  return eligible.filter(c => eligibleSet.has(c.code));
}

function slotsOverlap(s1, s2) {
  if (!s1 || !s2) return false;
  const shareDay = (s1.days || []).some(d => (s2.days || []).includes(d));
  if (!shareDay) return false;
  return Number(s1.start) < Number(s2.end) && Number(s2.start) < Number(s1.end);
}

function groupsClash(g1, g2) {
  if (!g1 || !g2) return false;
  return (g1.slots || []).some(s1 => (g2.slots || []).some(s2 => slotsOverlap(s1, s2)));
}

function formatSlotSummary(slots) {
  return (slots || []).map(s => {
    const dStr = (s.days || []).join("-");
    const st = String(s.start).padStart(2, "0") + ":00";
    const en = String(s.end).padStart(2, "0") + ":00";
    return `${dStr} ${st}-${en}${s.room ? ` (${s.room})` : ""}`;
  }).join(" · ");
}

/**
 * Evalúa si un grupo candidato choca con alguno de los grupos actualmente activos
 * en los demás cursos del planificador.
 */
function getGroupClashes(state, courseCode, candidateGroup) {
  const clashes = [];
  (state.selectedCourses || []).forEach(sc => {
    if (sc.code === courseCode || !sc.activeGroupId) return;
    const activeGrp = (sc.groups || []).find(g => g.id === sc.activeGroupId);
    if (activeGrp && groupsClash(candidateGroup, activeGrp)) {
      clashes.push(`${sc.code} (G${activeGrp.number})`);
    }
  });
  return clashes;
}

function toggleAssumeEnrolledPassed(checked) {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  state.assumeEnrolledPassed = checked;
  savePlanner();
  renderPlannerView();
}

function addCourseToPlanner(code, name, cred) {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const normCode = (code || "").trim().toUpperCase();
  if (!normCode) return;
  if (state.selectedCourses.some(c => c.code === normCode)) {
    showToast(`${normCode} ya está en tu borrador de matrícula.`);
    return;
  }
  state.selectedCourses.push({
    code: normCode,
    name: name || normCode,
    cred: Number(cred) || 0,
    activeGroupId: null,
    groups: []
  });
  plannerValidCombos = [];
  savePlanner();
  renderPlannerView();
  showToast(`${normCode} agregado a tu matrícula. Ahora puedes agregarle grupos.`);
}

function addAnyCourseFromSelect() {
  const sel = document.getElementById("plannerAnyCourseSelect");
  if (!sel || sel.value === "") return;
  const plan = getActivePlan();
  const allCourses = getAllCoursesOfPlan(plan);
  const picked = allCourses[Number(sel.value)];
  if (!picked) return;
  addCourseToPlanner(picked.code, picked.name, picked.cred);
}

function removeCourseFromPlanner(code) {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  state.selectedCourses = state.selectedCourses.filter(c => c.code !== code);
  plannerValidCombos = [];
  savePlanner();
  renderPlannerView();
}

function selectPlannerGroup(courseCode, groupId) {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const course = state.selectedCourses.find(c => c.code === courseCode);
  if (!course) return;
  course.activeGroupId = (course.activeGroupId === groupId) ? null : groupId;
  savePlanner();
  renderPlannerView();
}

function deletePlannerGroup(courseCode, groupId) {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const course = state.selectedCourses.find(c => c.code === courseCode);
  if (!course) return;
  course.groups = course.groups.filter(g => g.id !== groupId);
  if (course.activeGroupId === groupId) course.activeGroupId = null;
  plannerValidCombos = [];
  savePlanner();
  renderPlannerView();
  showToast("Grupo eliminado.");
}

function buildHourOptionsHTML(selectedVal, minH, maxH) {
  let opts = "";
  for (let h = minH; h <= maxH; h++) {
    const label = `${String(h).padStart(2, "0")}:00`;
    opts += `<option value="${h}" ${Number(selectedVal) === h ? "selected" : ""}>${label}</option>`;
  }
  return opts;
}

function addGroupSlotRow(initialSlot = null) {
  const container = document.getElementById("pgSlotsContainer");
  const slot = initialSlot || { days: ["L", "J"], start: 8, end: 10 };
  const row = document.createElement("div");
  row.className = "pg-slot-row bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2";
  row.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-1.5">
        ${PLANNER_DAYS.map(d => `
          <label class="cursor-pointer select-none">
            <input type="checkbox" value="${d.key}" class="pg-day-chk hidden peer" ${(slot.days || []).includes(d.key) ? "checked" : ""} />
            <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 peer-checked:bg-slate-900 peer-checked:text-white peer-checked:border-slate-900 transition">
              ${d.short}
            </span>
          </label>
        `).join("")}
      </div>
      <button type="button" onclick="this.closest('.pg-slot-row').remove()" class="text-slate-400 hover:text-red-600 text-xs font-bold px-1.5" title="Quitar bloque">✕</button>
    </div>
    <div class="grid grid-cols-2 gap-2">
      <div>
        <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Hora inicio</label>
        <select class="pg-start w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs bg-white font-semibold">
          ${buildHourOptionsHTML(slot.start, 7, 21)}
        </select>
      </div>
      <div>
        <label class="block text-[10px] font-semibold text-slate-500 mb-0.5">Hora fin</label>
        <select class="pg-end w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs bg-white font-semibold">
          ${buildHourOptionsHTML(slot.end, 8, 22)}
        </select>
      </div>
    </div>
  `;
  container.appendChild(row);
}

function openAddGroupModal(courseCode, groupId = null) {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const course = state.selectedCourses.find(c => c.code === courseCode);
  if (!course) return;

  editingGroupTarget = { courseCode, groupId };
  const existing = groupId ? (course.groups || []).find(g => g.id === groupId) : null;
  const nextNum = String((course.groups || []).length + 1).padStart(2, "0");

  document.getElementById("modalGroupTitle").textContent = existing
    ? `Editar Grupo ${existing.number} · ${course.code}`
    : `Agregar Grupo · ${course.code} (${course.name})`;

  document.getElementById("pgNumber").value = existing ? existing.number : nextNum;
  document.getElementById("pgProf").value = existing ? (existing.prof || "") : "";

  const container = document.getElementById("pgSlotsContainer");
  container.innerHTML = "";
  if (existing && existing.slots && existing.slots.length > 0) {
    existing.slots.forEach(s => addGroupSlotRow(s));
  } else {
    addGroupSlotRow({ days: ["L", "J"], start: 8, end: 10 });
  }

  openModal("modalAddPlannerGroup");
}

/**
 * Genera automáticamente todas las combinaciones de grupos libres de choques
 * para los cursos que tengan al menos un grupo registrado.
 */
function generateClashFreeSchedules() {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const coursesWithGroups = (state.selectedCourses || []).filter(c => (c.groups || []).length > 0);

  if (coursesWithGroups.length === 0) {
    showToast("Agrega al menos un grupo a tus cursos antes de generar combinaciones.");
    return;
  }

  const validCombos = [];
  const MAX_COMBOS = 60;

  const backtrack = (idx, chosen) => {
    if (validCombos.length >= MAX_COMBOS) return;
    if (idx === coursesWithGroups.length) {
      validCombos.push(chosen.map(item => ({ code: item.code, groupId: item.group.id })));
      return;
    }
    const course = coursesWithGroups[idx];
    for (const grp of course.groups) {
      const hasClash = chosen.some(prev => groupsClash(prev.group, grp));
      if (!hasClash) {
        chosen.push({ code: course.code, group: grp });
        backtrack(idx + 1, chosen);
        chosen.pop();
      }
    }
  };

  backtrack(0, []);
  plannerValidCombos = validCombos;
  plannerComboIndex = 0;

  if (validCombos.length === 0) {
    showToast("No se encontró ninguna combinación sin choques entre los grupos ingresados.");
    renderPlannerView();
    return;
  }

  applyPlannerCombo(0);
  showToast(`¡Se encontraron ${validCombos.length}${validCombos.length >= MAX_COMBOS ? "+" : ""} horarios sin choques!`);
}

function applyPlannerCombo(index) {
  if (!plannerValidCombos.length) return;
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  plannerComboIndex = (index + plannerValidCombos.length) % plannerValidCombos.length;
  const combo = plannerValidCombos[plannerComboIndex];

  combo.forEach(item => {
    const course = state.selectedCourses.find(c => c.code === item.code);
    if (course) course.activeGroupId = item.groupId;
  });

  savePlanner();
  renderPlannerView();
}

function copyEnrollmentSummary() {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  if (!state.selectedCourses.length) {
    showToast("No hay cursos en tu borrador de matrícula.");
    return;
  }
  const totalCred = state.selectedCourses.reduce((a, c) => a + (Number(c.cred) || 0), 0);
  const lines = [
    `Planificación de Matrícula — ${plan.title}`,
    `Total: ${totalCred} créditos (${state.selectedCourses.length} cursos)`,
    "----------------------------------------"
  ];
  state.selectedCourses.forEach(sc => {
    const grp = (sc.groups || []).find(g => g.id === sc.activeGroupId);
    if (grp) {
      lines.push(`• ${sc.code} ${sc.name} (${sc.cred} créd.) — Grupo ${grp.number} | ${formatSlotSummary(grp.slots)}${grp.prof ? " | " + grp.prof : ""}`);
    } else {
      lines.push(`• ${sc.code} ${sc.name} (${sc.cred} créd.) — Sin grupo asignado`);
    }
  });

  const ta = document.createElement("textarea");
  ta.value = lines.join("\n");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast("Resumen de matrícula y grupos copiado al portapapeles.");
  } catch (e) {
    showToast("No se pudo copiar automáticamente.");
  }
  document.body.removeChild(ta);
}

/**
 * Normaliza una sigla quitando guiones y espacios (ej. "IE-0209" -> "IE0209")
 * para empatar sin fallos los códigos del plan con los de la Guía de Horarios UCR.
 */
function normalizeCodeKey(code) {
  return (code || "").toUpperCase().replace(/[\s-]+/g, "").trim();
}

/**
 * Extrae todos los bloques de días y horas presentes en una línea de la Guía de Horarios.
 * Soporta formatos UCR como "L, J 08:00 a 09:50", "K-V 10:00-11:50", "L 13 a 15:50",
 * redondeando los minutos finales >= 30 (ej. :50) a la hora completa siguiente.
 */
function extractRoomFromLine(rawLine) {
  if (!rawLine) return "";
  const m = rawLine.match(/\b((?:\d{3,4}|AV\d{2})\s+[A-ZÁÉÍÓÚÑ]{1,4}(?:\s*-\s*|\s+)[A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ\s.\-]{1,48})/i);
  if (!m) return "";
  return m[1]
    .replace(/\b(?:EXCLUS(?:IVO|\.)|QUEDA\s+MATRIC|SE\s+IMPARTE|M[AÁ]S\s+\d|AULA\s+\d).*$/i, "")
    .replace(/\b[LKMJVS](?:[\s,./-]+[LKMJVS])*\s+\d{1,2}:\d{2}.*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractSlotsFromLine(rawLine) {
  const slots = [];
  if (!rawLine) return slots;

  const line = rawLine
    .replace(/\bLunes\b/gi, "L")
    .replace(/\bMartes\b/gi, "K")
    .replace(/\bMi[eé]rcoles\b/gi, "M")
    .replace(/\bJueves\b/gi, "J")
    .replace(/\bViernes\b/gi, "V")
    .replace(/\bS[aá]bado\b/gi, "S");

  const room = extractRoomFromLine(rawLine);
  const regex = /(?:^|[\s(;|])((?:[LKMJVS](?=$|[\s,.:\/\-]))(?:\s*(?:,|\.|\/|-|y|\s)\s*[LKMJVS](?=$|[\s,.:\/\-]))*)\s*:?\s*(\d{1,2})(?::(\d{2}))?\s*(?:a|-|–|—|hasta)\s*(\d{1,2})(?::(\d{2}))?/gi;
  let match;

  while ((match = regex.exec(line)) !== null) {
    const daysStr = match[1].toUpperCase();
    const startH = parseInt(match[2], 10);
    const endH = parseInt(match[4], 10);
    const endM = match[5] ? parseInt(match[5], 10) : 0;
    const normalizedEnd = endM >= 30 ? endH + 1 : endH;

    if (isNaN(startH) || isNaN(normalizedEnd)) continue;
    if (startH < 6 || startH > 21 || normalizedEnd <= startH || normalizedEnd > 23) continue;

    const days = Array.from(new Set(daysStr.match(/[LKMJVS]/g) || []));
    if (days.length === 0) continue;

    slots.push({ days, start: startH, end: normalizedEnd, room });
  }

  return slots;
}

/**
 * Extrae el texto de un PDF de Guía de Horarios preservando las filas horizontales
 * según las coordenadas Y/X de cada elemento de texto.
 */
async function extractTextLinesFromPDF(file, onProgress) {
  if (typeof pdfjsLib === "undefined") {
    throw new Error("La librería PDF.js no pudo cargarse. Verifica tu conexión a internet o usa la opción de pegar texto.");
  }
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const allLines = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    if (onProgress) onProgress(pageNum, pdf.numPages);
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();

    // Agrupar fragmentos por fila (tolerancia de ~4px en Y)
    const rows = [];
    for (const item of textContent.items) {
      const str = (item.str || "").trim();
      if (!str) continue;
      const x = item.transform[4];
      const y = item.transform[5];

      let row = rows.find(r => Math.abs(r.y - y) <= 4);
      if (!row) {
        row = { y, items: [] };
        rows.push(row);
      }
      row.items.push({ x, str });
    }

    // Ordenar de arriba hacia abajo y de izquierda a derecha
    rows.sort((a, b) => b.y - a.y);
    for (const r of rows) {
      r.items.sort((a, b) => a.x - b.x);
      const lineText = r.items.map(i => i.str).join(" ").replace(/\s+/g, " ").trim();
      if (lineText) allLines.push(lineText);
    }
  }

  return allLines;
}

/**
 * Analiza líneas de texto de una Guía de Horarios UCR y extrae los cursos
 * (filtrados por elegibles o por todo el plan) junto con sus grupos y bloques horarios.
 */
function parseUcrScheduleText(lines, scope = "eligible") {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const eligible = getEligibleCoursesForPlanner(plan, state.assumeEnrolledPassed);
  const allPlanCourses = getAllCoursesOfPlan(plan);

  const allowedMap = new Map();
  if (scope === "eligible") {
    eligible.forEach(c => allowedMap.set(normalizeCodeKey(c.code), { ...c, isEligible: true }));
    (state.selectedCourses || []).forEach(c => {
      const k = normalizeCodeKey(c.code);
      if (!allowedMap.has(k)) allowedMap.set(k, { code: c.code, name: c.name, cred: c.cred, isEligible: true });
    });
  } else {
    const eligSet = new Set(eligible.map(c => normalizeCodeKey(c.code)));
    allPlanCourses.forEach(c => {
      const k = normalizeCodeKey(c.code);
      if (!allowedMap.has(k)) {
        allowedMap.set(k, { code: c.code, name: c.name, cred: c.cred, isEligible: eligSet.has(k) });
      }
    });
  }

  const detectedByCode = new Map(); // normCode -> { courseInfo, groupsMap: Map(groupNum -> { number, prof, slots }) }
  let currentAllowedKey = null;
  let currentGroupObj = null;
  let skipClosedGroup = false;

  const courseCodeRegex = /\b([A-Z]{1,4})[-\s]?(\d{4})\b|\b(EG-?I{1,2}|SR-?I{1,2})\b/i;

  for (const rawLine of lines) {
    const line = (rawLine || "").trim();
    if (!line) continue;

    // Inicio de bloque de curso en Guía de Horarios UCR ("Recinto: ...")
    if (/^Recinto\s*:/i.test(line)) {
      currentAllowedKey = null;
      currentGroupObj = null;
      skipClosedGroup = false;
      continue;
    }

    // Encabezado oficial de curso ("Sigla: XP0254 - ...")
    if (/^Sigla\s*:/i.test(line)) {
      const cm = line.match(courseCodeRegex);
      currentGroupObj = null;
      skipClosedGroup = false;
      if (cm) {
        const rawCode = cm[3] ? cm[3] : `${cm[1]}${cm[2]}`;
        const normKey = normalizeCodeKey(rawCode);
        if (allowedMap.has(normKey)) {
          currentAllowedKey = normKey;
          if (!detectedByCode.has(normKey)) {
            detectedByCode.set(normKey, {
              course: allowedMap.get(normKey),
              groupsMap: new Map()
            });
          }
        } else {
          currentAllowedKey = null;
        }
      } else {
        currentAllowedKey = null;
      }
      continue;
    }

    // Ignorar líneas de requisitos, correquisitos o notas administrativas que mencionan otras siglas/grupos
    if (/^(?:req(?:uisito)?s?|correq(?:uisito)?s?)\s*[:.]/i.test(line)) continue;
    if (/QUEDA\s+MATRIC|SE\s+IMPARTE\s+EN\s+CONJUNTO|EXCLUS(?:IVO|\.)/i.test(line)) continue;

    let workingLine = line;

    // Respaldo para texto pegado manualmente sin "Sigla:" al inicio
    const codeMatch = line.match(courseCodeRegex);
    if (codeMatch) {
      const matchIdx = codeMatch.index || 0;
      const rawCode = codeMatch[3] ? codeMatch[3] : `${codeMatch[1]}${codeMatch[2]}`;
      const normKey = normalizeCodeKey(rawCode);
      if (matchIdx <= 12) {
        if (allowedMap.has(normKey)) {
          currentAllowedKey = normKey;
          currentGroupObj = null;
          skipClosedGroup = false;
          if (!detectedByCode.has(normKey)) {
            detectedByCode.set(normKey, {
              course: allowedMap.get(normKey),
              groupsMap: new Map()
            });
          }
          workingLine = line.slice(matchIdx + codeMatch[0].length).trim();
        } else {
          currentAllowedKey = null;
          currentGroupObj = null;
          skipClosedGroup = false;
          continue;
        }
      }
    }

    if (!currentAllowedKey) continue;

    // 2. Detectar número de grupo (soporta "Grupo: 901.", "Grupo 001", "G01" o "001 ...")
    let foundGroupNum = null;
    const explicitGrp = workingLine.match(/\b(?:Grupo|Gr\.?|Grp\.?|G-?)\s*:?\s*0*(\d{1,3})\b/i);
    if (explicitGrp) {
      foundGroupNum = String(parseInt(explicitGrp[1], 10)).padStart(2, "0");
    } else {
      const leadingGrp = workingLine.match(/^0*(\d{1,3})(?=\s+(?![:0-9]{2,5}\b))/);
      if (leadingGrp) {
        const rawNumToken = workingLine.match(/^(\d{1,3})\b/)[1];
        const numVal = parseInt(leadingGrp[1], 10);
        if ((rawNumToken.length >= 2 || extractSlotsFromLine(workingLine).length > 0) && numVal >= 1 && numVal <= 999) {
          foundGroupNum = String(numVal).padStart(2, "0");
          workingLine = workingLine.slice(rawNumToken.length).trim();
        }
      }
    }

    const entry = detectedByCode.get(currentAllowedKey);
    if (foundGroupNum) {
      if (/\bCERRADO\b/i.test(workingLine)) {
        skipClosedGroup = true;
        currentGroupObj = null;
        continue;
      }
      skipClosedGroup = false;
      if (!entry.groupsMap.has(foundGroupNum)) {
        entry.groupsMap.set(foundGroupNum, {
          number: foundGroupNum,
          prof: "",
          slots: []
        });
      }
      currentGroupObj = entry.groupsMap.get(foundGroupNum);
    }

    if (skipClosedGroup) continue;

    // Capturar nombre del profesor si aparece en la línea del grupo
    if (currentGroupObj && !currentGroupObj.prof) {
      const profMatch = line.match(/\bProfesor\s*:\s*([A-ZÁÉÍÓÚÑ][A-ZÁÉÍÓÚÑ\s]{4,60})/i);
      if (profMatch) {
        const cleanProf = profMatch[1]
          .replace(/\b(?:Aula\s+y\s+Edificio|D[ií]a\s+y\s+Hora|Modalidad).*$/i, "")
          .replace(/\s+/g, " ")
          .trim();
        if (cleanProf.length >= 5) currentGroupObj.prof = cleanProf;
      }
    }

    // 3. Extraer bloques de horario en esta línea
    const slots = extractSlotsFromLine(workingLine);
    if (slots.length > 0) {
      if (!currentGroupObj) {
        const fallbackNum = "01";
        if (!entry.groupsMap.has(fallbackNum)) {
          entry.groupsMap.set(fallbackNum, { number: fallbackNum, prof: "", slots: [] });
        }
        currentGroupObj = entry.groupsMap.get(fallbackNum);
      }

      slots.forEach(s => {
        const already = currentGroupObj.slots.some(ex =>
          ex.start === s.start && ex.end === s.end && ex.days.join(",") === s.days.join(",")
        );
        if (!already) currentGroupObj.slots.push(s);
      });
    } else if (currentGroupObj && currentGroupObj.slots.length > 0) {
      // Si el PDF puso el Aula y Edificio en la línea siguiente, asociarlo al bloque sin aula
      const standaloneRoom = extractRoomFromLine(workingLine);
      if (standaloneRoom) {
        const slotWithoutRoom = currentGroupObj.slots.find(s => !s.room);
        if (slotWithoutRoom) slotWithoutRoom.room = standaloneRoom;
      }
    }
  }

  // Filtrar solo los cursos que efectivamente tienen al menos un grupo con horario válido
  const results = [];
  detectedByCode.forEach(({ course, groupsMap }) => {
    const validGroups = Array.from(groupsMap.values()).filter(g => g.slots.length > 0);
    if (validGroups.length > 0) {
      results.push({
        code: course.code,
        name: course.name,
        cred: course.cred,
        isEligible: course.isEligible,
        groups: validGroups
      });
    }
  });

  return results;
}

function openImportScheduleModal() {
  lastParsedScheduleLines = [];
  lastParsedScheduleCourses = [];
  document.getElementById("schedulePdfInput").value = "";
  document.getElementById("scheduleTextInput").value = "";
  const statusEl = document.getElementById("pdfParseStatus");
  statusEl.classList.add("hidden");
  statusEl.textContent = "";
  const previewEl = document.getElementById("pdfParsedPreview");
  previewEl.classList.add("hidden");
  previewEl.innerHTML = "";
  document.getElementById("btnApplyParsedSchedule").classList.add("hidden");
  openModal("modalImportSchedulePDF");
}

function renderParsedSchedulePreview() {
  const scope = document.getElementById("pdfImportScope").value;
  const results = parseUcrScheduleText(lastParsedScheduleLines, scope);
  lastParsedScheduleCourses = results;

  const statusEl = document.getElementById("pdfParseStatus");
  const previewEl = document.getElementById("pdfParsedPreview");
  const applyBtn = document.getElementById("btnApplyParsedSchedule");

  if (results.length === 0) {
    statusEl.className = "mb-3 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-50 border border-amber-200 text-amber-900";
    statusEl.textContent = scope === "eligible"
      ? "No se encontraron cursos elegibles con horario en este archivo. Prueba cambiar el filtro arriba a 'Todos los cursos de esta carrera' o verifica tus materias aprobadas."
      : "No se detectaron cursos de esta carrera con horarios reconocibles en el texto. Verifica que el PDF sea una Guía de Horarios con texto seleccionable (no escaneado como imagen).";
    statusEl.classList.remove("hidden");
    previewEl.classList.add("hidden");
    applyBtn.classList.add("hidden");
    return;
  }

  const totalGroups = results.reduce((a, r) => a + r.groups.length, 0);
  statusEl.className = "mb-3 px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-50 border border-emerald-200 text-emerald-900";
  statusEl.textContent = `✓ Se detectaron ${results.length} ${results.length === 1 ? "curso" : "cursos"} y ${totalGroups} ${totalGroups === 1 ? "grupo" : "grupos"} con horario listo para cargar.`;
  statusEl.classList.remove("hidden");

  previewEl.innerHTML = `
    <div class="flex items-center justify-between text-[11px] font-bold text-slate-600 px-1">
      <span>Selecciona los cursos que deseas cargar al planificador:</span>
      <button type="button" onclick="document.querySelectorAll('.pdf-course-chk').forEach(c => c.checked = true)" class="text-blue-600 hover:underline">Marcar todos</button>
    </div>
    <div class="space-y-2 max-h-[300px] overflow-y-auto pr-1">
      ${results.map((r, idx) => `
        <label class="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 cursor-pointer">
          <input type="checkbox" class="pdf-course-chk mt-0.5 rounded border-slate-300 text-emerald-600" value="${idx}" checked />
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-mono text-xs font-extrabold text-slate-900">${r.code}</span>
              <span class="text-xs font-semibold text-slate-800">${r.name}</span>
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">${r.cred} cr.</span>
              <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">${r.groups.length} ${r.groups.length === 1 ? "grupo" : "grupos"}</span>
            </div>
            <div class="flex flex-wrap gap-1.5 mt-1.5">
              ${r.groups.map(g => `
                <span class="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700">
                  <strong>G${g.number}:</strong> ${formatSlotSummary(g.slots)}
                </span>
              `).join("")}
            </div>
          </div>
        </label>
      `).join("")}
    </div>
  `;
  previewEl.classList.remove("hidden");
  applyBtn.classList.remove("hidden");
}

function applyParsedScheduleToPlanner() {
  const checkedIdxs = Array.from(document.querySelectorAll(".pdf-course-chk:checked")).map(el => Number(el.value));
  if (checkedIdxs.length === 0) {
    showToast("Selecciona al menos un curso para cargar.");
    return;
  }

  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  let addedCourses = 0;
  let addedGroups = 0;

  checkedIdxs.forEach(idx => {
    const parsed = lastParsedScheduleCourses[idx];
    if (!parsed) return;

    let targetCourse = state.selectedCourses.find(c => normalizeCodeKey(c.code) === normalizeCodeKey(parsed.code));
    if (!targetCourse) {
      targetCourse = {
        code: parsed.code,
        name: parsed.name,
        cred: parsed.cred,
        activeGroupId: null,
        groups: []
      };
      state.selectedCourses.push(targetCourse);
      addedCourses++;
    }

    parsed.groups.forEach(g => {
      const exists = targetCourse.groups.some(ex => ex.number === g.number);
      if (!exists) {
        const newGrp = {
          id: `grp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          number: g.number,
          prof: g.prof || "",
          slots: g.slots
        };
        targetCourse.groups.push(newGrp);
        addedGroups++;
        if (!targetCourse.activeGroupId && getGroupClashes(state, targetCourse.code, newGrp).length === 0) {
          targetCourse.activeGroupId = newGrp.id;
        }
      }
    });
  });

  plannerValidCombos = [];
  savePlanner();
  closeModal("modalImportSchedulePDF");
  renderPlannerView();
  showToast(`¡Listo! Se cargaron ${addedCourses} cursos y ${addedGroups} grupos. Ahora prueba "✨ Generar horarios sin choques".`);
}

function renderPlannerView() {
  const plan = getActivePlan();
  const container = document.getElementById("plannerContainer");
  if (!plan || !container) return;

  const state = getPlannerState(plan.id);
  const statusSets = getCourseStatusSets(plan.id);
  const eligibleCourses = getEligibleCoursesForPlanner(plan, state.assumeEnrolledPassed);
  const selectedCodesSet = new Set((state.selectedCourses || []).map(c => c.code));
  const allCoursesOfPlan = getAllCoursesOfPlan(plan);

  const totalPlannedCreds = (state.selectedCourses || []).reduce((a, c) => a + (Number(c.cred) || 0), 0);

  // Construir mapa de celdas ocupadas para la cuadrícula semanal (L-S, 07:00-21:00)
  const cellMap = {}; // "L_8" => [ { code, name, groupNum, prof, color, start, end } ]
  let minHour = 7;
  let maxHour = 21;
  let totalClashSlots = 0;

  (state.selectedCourses || []).forEach((sc, cIdx) => {
    if (!sc.activeGroupId) return;
    const grp = (sc.groups || []).find(g => g.id === sc.activeGroupId);
    if (!grp) return;
    const color = PLANNER_COLORS[cIdx % PLANNER_COLORS.length];
    (grp.slots || []).forEach(slot => {
      const st = Math.max(7, Number(slot.start) || 7);
      const en = Math.min(22, Number(slot.end) || st + 1);
      if (st < minHour) minHour = st;
      if (en > maxHour) maxHour = en;
      (slot.days || []).forEach(day => {
        for (let h = st; h < en; h++) {
          const key = `${day}_${h}`;
          if (!cellMap[key]) cellMap[key] = [];
          cellMap[key].push({
            code: sc.code,
            name: sc.name,
            groupNum: grp.number,
            prof: grp.prof || "",
            color,
            isFirstHour: h === st,
            room: slot.room || ""
          });
        }
      });
    });
  });

  Object.values(cellMap).forEach(entries => {
    if (entries.length > 1) totalClashSlots++;
  });

  // Determinar rango de horas visible (por defecto 7 a 21 para que se vea cómodo)
  const startHourGrid = 7;
  const endHourGrid = Math.max(20, maxHour);

  let scheduleRowsHTML = "";
  for (let h = startHourGrid; h < endHourGrid; h++) {
    const hourLabel = `${String(h).padStart(2, "0")}:00`;
    scheduleRowsHTML += `
      <tr class="border-b border-slate-100">
        <td class="py-1.5 px-2 text-[10px] font-mono font-bold text-slate-500 bg-slate-50/70 border-r border-slate-200 whitespace-nowrap align-top w-14">
          ${hourLabel}
        </td>
        ${PLANNER_DAYS.map(d => {
          const entries = cellMap[`${d.key}_${h}`] || [];
          if (entries.length === 0) {
            return `<td class="p-0.5 border-r border-slate-100 h-10 align-top"></td>`;
          }
          if (entries.length > 1) {
            return `
              <td class="p-0.5 border-r border-slate-100 align-top bg-red-50">
                <div class="rounded-md bg-red-600 text-white px-1.5 py-1 text-[10px] leading-tight shadow-xs">
                  <div class="font-extrabold">⚠ CHOQUE</div>
                  ${entries.map(e => `<div class="truncate">${e.code} (G${e.groupNum})</div>`).join("")}
                </div>
              </td>
            `;
          }
          const e = entries[0];
          return `
            <td class="p-0.5 border-r border-slate-100 align-top">
              <div class="rounded-md ${e.color.bg} border ${e.color.border} ${e.color.text} px-1.5 py-1 text-[10px] leading-tight h-full">
                <div class="font-extrabold truncate">${e.code} <span class="font-bold opacity-80">G${e.groupNum}</span></div>
                ${e.isFirstHour ? `<div class="truncate text-[9px] opacity-90">${e.name}</div>` : ""}
                ${e.isFirstHour && e.room ? `<div class="truncate text-[8.5px] font-semibold opacity-80">📍 ${e.room}</div>` : ""}
              </div>
            </td>
          `;
        }).join("")}
      </tr>
    `;
  }

  // Lista de cursos elegibles para el próximo semestre
  const eligibleHTML = eligibleCourses.length === 0
    ? `<div class="text-xs text-slate-500 py-4 text-center">No hay cursos disponibles nuevos con el estado actual (o ya aprobaste toda la malla).</div>`
    : eligibleCourses.map(c => {
        const alreadyAdded = selectedCodesSet.has(c.code);
        return `
          <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border ${alreadyAdded ? "bg-emerald-50/70 border-emerald-200" : "bg-white border-slate-200 hover:border-slate-300"} transition">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="font-mono text-xs font-extrabold text-slate-900">${c.code}</span>
                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">${c.cycleLabel} · ${c.cred} cr.</span>
                ${c.isRetry ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-700">Por repetir</span>` : ""}
                ${c.unlockedByEnrolled ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700" title="Disponible asumiendo que apruebas tus cursos en curso">Si pasas en curso</span>` : ""}
              </div>
              <div class="text-xs text-slate-700 font-medium truncate mt-0.5">${c.name}</div>
              ${c.co && c.co.length ? `<div class="text-[10px] text-blue-700 font-semibold mt-0.5">CO: ${c.co.join(", ")}</div>` : ""}
            </div>
            ${alreadyAdded
              ? `<span class="text-[11px] font-bold text-emerald-700 shrink-0 px-2">✓ En lista</span>`
              : `<button type="button" onclick="addCourseToPlanner('${c.code}', '${c.name.replace(/'/g, "\\'")}', ${c.cred})"
                  class="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-[11px] font-bold transition">
                  + Planear
                </button>`}
          </div>
        `;
      }).join("");

  // Lista de cursos en el borrador de matrícula con sus grupos y detección de choques
  const selectedCoursesHTML = (state.selectedCourses || []).length === 0
    ? `
      <div class="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-6 text-center text-xs text-slate-500">
        <strong class="block text-slate-700 mb-1">Tu borrador de matrícula está vacío</strong>
        Haz clic en <strong>+ Planear</strong> en los cursos disponibles a la izquierda y luego agrega los grupos (G01, G02...) que ofrece tu escuela.
      </div>
    `
    : state.selectedCourses.map((sc, cIdx) => {
        const color = PLANNER_COLORS[cIdx % PLANNER_COLORS.length];
        const groupsHTML = (sc.groups || []).length === 0
          ? `<p class="text-[11px] text-slate-400 italic mt-2">Sin grupos aún. Agrega los horarios disponibles de este curso para revisar choques.</p>`
          : `<div class="mt-2.5 space-y-1.5">
              ${sc.groups.map(grp => {
                const isActive = sc.activeGroupId === grp.id;
                const clashes = getGroupClashes(state, sc.code, grp);
                const hasClash = clashes.length > 0;
                return `
                  <div class="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl border transition ${
                    isActive
                      ? (hasClash ? "bg-red-50 border-red-400 ring-1 ring-red-300" : `${color.bg} ${color.border} ring-1 ring-slate-300`)
                      : (hasClash ? "bg-slate-50 border-red-200 opacity-85" : "bg-white border-slate-200 hover:border-slate-400")
                  }">
                    <button type="button" onclick="selectPlannerGroup('${sc.code}', '${grp.id}')" class="flex-1 text-left min-w-0">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="inline-flex items-center justify-center w-4 h-4 rounded-full border text-[10px] font-bold ${isActive ? "bg-slate-900 border-slate-900 text-white" : "border-slate-400 bg-white text-transparent"}">✓</span>
                        <span class="text-xs font-extrabold text-slate-900">Grupo ${grp.number}</span>
                        ${hasClash
                          ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-700 border border-red-200">⚠ Choque: ${clashes.join(", ")}</span>`
                          : `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 border border-emerald-200">✓ Compatible</span>`}
                      </div>
                      <div class="text-[11px] font-semibold text-slate-700 mt-0.5">${formatSlotSummary(grp.slots)}</div>
                      ${grp.prof ? `<div class="text-[10px] text-slate-500">${grp.prof}</div>` : ""}
                    </button>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" onclick="openAddGroupModal('${sc.code}', '${grp.id}')" class="px-2 py-1 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-[10px] font-semibold text-slate-600" title="Editar grupo">Editar</button>
                      <button type="button" onclick="deletePlannerGroup('${sc.code}', '${grp.id}')" class="px-1.5 py-1 rounded-md text-slate-400 hover:text-red-600 text-xs font-bold" title="Eliminar grupo">✕</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>`;

        return `
          <div class="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-xs">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span class="w-2.5 h-2.5 rounded-full ${color.dot} shrink-0"></span>
                <div class="min-w-0">
                  <div class="text-xs font-extrabold text-slate-900 truncate">${sc.code} · ${sc.name}</div>
                  <div class="text-[11px] text-slate-500 font-medium">${sc.cred} créditos · ${(sc.groups || []).length} ${(sc.groups || []).length === 1 ? "grupo" : "grupos"}</div>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="openAddGroupModal('${sc.code}')"
                  class="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-[11px] font-bold transition">
                  + Grupo
                </button>
                <button type="button" onclick="removeCourseFromPlanner('${sc.code}')"
                  class="px-1.5 py-1 rounded-lg text-slate-400 hover:text-red-600 text-xs font-bold" title="Quitar curso del borrador">✕</button>
              </div>
            </div>
            ${groupsHTML}
          </div>
        `;
      }).join("");

  const comboBarHTML = plannerValidCombos.length > 0
    ? `
      <div class="flex flex-wrap items-center justify-between gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2 text-xs text-emerald-900 mb-3">
        <span class="font-bold">✨ Horario sin choques: Opción ${plannerComboIndex + 1} de ${plannerValidCombos.length}</span>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="applyPlannerCombo(${plannerComboIndex - 1})" class="px-2.5 py-1 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-100 font-bold">← Anterior</button>
          <button type="button" onclick="applyPlannerCombo(${plannerComboIndex + 1})" class="px-2.5 py-1 rounded-lg bg-white border border-emerald-300 hover:bg-emerald-100 font-bold">Siguiente →</button>
        </div>
      </div>
    `
    : "";

  container.innerHTML = `
    <!-- Encabezado y controles globales del Planificador -->
    <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-5">
      <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 mb-4">
        <div>
          <h2 class="text-lg font-extrabold text-slate-900">Planificador de Matrícula y Horarios</h2>
          <p class="text-xs text-slate-600 mt-0.5">
            Selecciona los cursos que deseas llevar el próximo semestre, ingresa los distintos grupos disponibles y elige tu horario sin choques.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="openImportScheduleModal()"
            class="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition">
            📄 Subir Guía de Horarios (PDF)
          </button>
          <button type="button" onclick="generateClashFreeSchedules()"
            class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition">
            ✨ Generar horarios sin choques
          </button>
          <button type="button" onclick="copyEnrollmentSummary()"
            class="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition">
            Copiar resumen de grupos
          </button>

          <button type="button" onclick="exportSchedulePNG()"
            class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition"
            title="Descargar tu horario semanal como imagen PNG para el celular">
            🖼️ Imagen PNG
          </button>
          <button type="button" onclick="exportScheduleICS()"
            class="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition"
            title="Descargar archivo .ics para importar a Google Calendar o Apple Calendar">
            📅 Calendario (.ics)
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 text-xs">
        <label class="inline-flex items-center gap-2 cursor-pointer bg-blue-50 border border-blue-200 text-blue-900 px-3 py-2 rounded-xl font-semibold">
          <input type="checkbox" ${state.assumeEnrolledPassed ? "checked" : ""} onchange="toggleAssumeEnrolledPassed(this.checked)" class="rounded border-blue-300 text-blue-600" />
          <span>Asumir que aprobaré mis cursos matriculados actuales (${statusSets.enrolled.size})</span>
        </label>

        <div class="flex flex-wrap items-center gap-3">
          <span class="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 font-bold text-slate-800">
            Planeados: ${state.selectedCourses.length} cursos · ${totalPlannedCreds} créditos
          </span>
          <span class="px-3 py-1.5 rounded-xl border font-bold ${totalClashSlots > 0 ? "bg-red-50 border-red-200 text-red-700" : "bg-emerald-50 border-emerald-200 text-emerald-700"}">
            ${totalClashSlots > 0 ? `⚠ ${totalClashSlots} bloque(s) con choque` : "✓ Sin choques de horario"}
          </span>
        </div>
      </div>
    </div>

    <!-- Cuerpo principal: Columna izquierda (Cursos y Grupos) + Columna derecha (Horario Visual) -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Columna Izquierda: Cursos disponibles + Borrador con grupos -->
      <div class="lg:col-span-5 space-y-5">
        <!-- Borrador de matrícula y selector de grupos -->
        <div>
          <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
            1. Tus cursos a matricular y sus grupos (${state.selectedCourses.length})
          </h3>
          <div class="space-y-3">
            ${selectedCoursesHTML}
          </div>
        </div>

        <!-- Cursos elegibles según requisitos -->
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4">
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              2. Cursos disponibles según tu avance (${eligibleCourses.length})
            </h3>
          </div>
          <div class="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            ${eligibleHTML}
          </div>

          <!-- Agregar otro curso manualmente (optativa o levantamiento) -->
          <div class="mt-3 pt-3 border-t border-slate-200">
            <label class="block text-[11px] font-bold text-slate-600 mb-1">¿Llevarás una optativa o curso con levantamiento?</label>
            <div class="flex gap-1.5">
              <select id="plannerAnyCourseSelect" class="flex-1 min-w-0 text-xs border border-slate-300 rounded-lg px-2 py-1.5 bg-white">
                <option value="">Elegir cualquier curso del plan...</option>
                ${allCoursesOfPlan.map((c, idx) => `<option value="${idx}">[${c.code}] ${c.name} (${c.cred} cr.)</option>`).join("")}
              </select>
              <button type="button" onclick="addAnyCourseFromSelect()" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold shrink-0">
                + Añadir
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Columna Derecha: Horario Semanal Interactivo -->
      <div class="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 class="text-sm font-extrabold text-slate-900">Horario Semanal (Lunes a Sábado)</h3>
          <span class="text-[11px] text-slate-500">Haz clic en cualquier grupo a la izquierda para probarlo aquí</span>
        </div>
        ${comboBarHTML}
        <div class="overflow-x-auto">
          <table class="w-full border-collapse min-w-[540px] table-fixed">
            <thead>
              <tr class="bg-slate-900 text-white text-[11px] font-bold">
                <th class="py-2 px-2 text-left rounded-tl-lg w-14">Hora</th>
                ${PLANNER_DAYS.map((d, i) => `<th class="py-2 px-1 text-center ${i === PLANNER_DAYS.length - 1 ? "rounded-tr-lg" : ""}">${d.label}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${scheduleRowsHTML}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

/* =========================================================================
   4. INTERACTIVIDAD: REQUISITOS, PROGRESO Y EDICIÓN
   ========================================================================= */
function clearHighlights() {
  activeSelectedCode = null;
  document.querySelectorAll(".course-pill").forEach(el => {
    el.classList.remove("is-selected", "is-req", "is-co", "is-unlock", "is-dimmed", "is-missing-req", "is-blocked-target", "is-critical-path");
  });
  document.querySelectorAll(".course-split-top, .course-split-bottom").forEach(el => {
    el.classList.remove("is-missing-req");
  });
  document.getElementById("selectionBanner").classList.add("hidden");
}

/**
 * Construye un mapa con los cursos del plan actual (separando teoría y laboratorio
 * cuando una cápsula está dividida) para verificar requisitos faltantes con precisión.
 */
function buildCourseLookupMap() {
  const plan = getActivePlan();
  const map = new Map();
  const addFromCycles = (cycles) => {
    (cycles || []).forEach(cyc => {
      (cyc.courses || []).forEach(c => {
        const splitInfo = parseSplitCourse(c);
        if (splitInfo) {
          map.set(splitInfo.mainCode, {
            isSplit: true,
            mainCode: splitInfo.mainCode,
            mainName: splitInfo.mainName,
            labCode: splitInfo.labCode,
            labName: splitInfo.labName
          });
          map.set(splitInfo.labCode, {
            isSplit: false,
            code: splitInfo.labCode,
            name: splitInfo.labName
          });
        } else {
          map.set(c.code, {
            isSplit: false,
            code: c.code,
            name: c.name
          });
        }
      });
    });
  };
  addFromCycles(plan.cycles);
  (plan.emphases || []).forEach(e => addFromCycles(e.cycles));
  return map;
}

/**
 * Devuelve la lista de requisitos que aún faltan por aprobar para llevar un curso.
 * Si un requisito corresponde a un curso dividido (Teoría + Laboratorio), revisa
 * individualmente tanto la teoría como el laboratorio.
 */
function getMissingPrereqs(pillEl, statusSets) {
  const reqs = pillEl.dataset.req ? pillEl.dataset.req.split(",").filter(Boolean) : [];
  if (reqs.length === 0) return [];
  const lookup = buildCourseLookupMap();
  const missing = [];
  const seen = new Set();

  const addMissing = (code, name) => {
    if (!seen.has(code)) {
      seen.add(code);
      missing.push({ code, name });
    }
  };

  reqs.forEach(reqCode => {
    const entry = lookup.get(reqCode);
    if (entry && entry.isSplit) {
      if (!statusSets.passed.has(entry.mainCode)) {
        addMissing(entry.mainCode, entry.mainName);
      }
      if (!statusSets.passed.has(entry.labCode)) {
        addMissing(entry.labCode, entry.labName);
      }
    } else if (!statusSets.passed.has(reqCode)) {
      addMissing(reqCode, entry ? entry.name : reqCode);
    }
  });

  return missing;
}

/**
 * Resalta en rojo los cursos (o mitades de teoría/laboratorio) que faltan por aprobar
 * y muestra el detalle en la barra inferior/superior con opción de aprobar igual.
 */
function showMissingPrereqs(pillEl, targetCode, targetName, missing) {
  clearHighlights();
  pillEl.classList.add("is-blocked-target");

  missing.forEach(m => {
    const partNodes = document.querySelectorAll(`[data-part-code="${m.code}"]`);
    if (partNodes.length > 0) {
      partNodes.forEach(node => node.classList.add("is-missing-req"));
    } else {
      document.querySelectorAll(`.course-pill[data-code="${m.code}"]`).forEach(node => {
        node.classList.add("is-missing-req");
      });
    }
  });

  const missingListHTML = missing
    .map(m => `<span class="inline-block bg-red-500/20 border border-red-400/50 text-red-200 px-1.5 py-0.5 rounded font-semibold">${m.code} · ${m.name}</span>`)
    .join(" ");

  const banner = document.getElementById("selectionBanner");
  document.getElementById("selectionInfo").innerHTML = `
    <div class="flex flex-wrap items-center gap-1.5">
      <span class="text-amber-300 font-bold">Faltan requisitos para ${targetCode} (${targetName}):</span>
      ${missingListHTML}
      <button type="button" onclick="togglePassedCourse('${targetCode}')"
        class="ml-1 px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold transition">
        Marcar aprobado igual
      </button>
    </div>
  `;
  banner.classList.remove("hidden");
}

function togglePassedCourse(code) {
  const plan = getActivePlan();
  if (!passedMap[plan.id]) passedMap[plan.id] = [];
  const idx = passedMap[plan.id].indexOf(code);
  if (idx >= 0) passedMap[plan.id].splice(idx, 1);
  else passedMap[plan.id].push(code);
  saveProgress();
  renderActivePlan();
}

function toggleTcuMilestone() {
  if (clickMode !== "progress") {
    showToast("Cambia al modo 'Aprobados' arriba para marcar o desmarcar el TCU.");
    return;
  }
  const plan = getActivePlan();
  if (!passedMap[plan.id]) passedMap[plan.id] = [];
  const idx = passedMap[plan.id].indexOf("TCU");
  if (idx >= 0) {
    passedMap[plan.id].splice(idx, 1);
    showToast("TCU desmarcado.");
  } else {
    passedMap[plan.id].push("TCU");
    showToast("¡TCU (300 horas) marcado como aprobado!");
  }
  saveProgress();
  renderActivePlan();
}

/**
 * Marca o desmarca como aprobados todos los cursos de un ciclo completo
 * (incluyendo teoría y laboratorio de cursos divididos) con un solo clic.
 */
function toggleCyclePassed(scope, enfIdx, cycIdx) {
  const plan = getActivePlan();
  const cycles = getCycleArray(plan, scope, enfIdx);
  const cycle = cycles && cycles[cycIdx];
  if (!cycle) return;

  const codes = getCycleCourseCodes(cycle);
  if (codes.length === 0) return;

  if (!passedMap[plan.id]) passedMap[plan.id] = [];
  const currentSet = new Set(passedMap[plan.id]);
  const allPassed = codes.every(code => currentSet.has(code));

  if (allPassed) {
    codes.forEach(code => currentSet.delete(code));
    showToast(`Ciclo ${cycle.roman} desmarcado.`);
  } else {
    codes.forEach(code => currentSet.add(code));
    showToast(`Todo el Ciclo ${cycle.roman} marcado como aprobado.`);
  }

  passedMap[plan.id] = Array.from(currentSet);
  saveProgress();
  clearHighlights();
  renderActivePlan();
}

/**
 * Marca como aprobados todos los ciclos desde el Ciclo I hasta el ciclo seleccionado
 * (útil para estudiantes avanzados que tienen varios bloques completos aprobados).
 */
function approveUpToCycle(targetIdx) {
  const plan = getActivePlan();
  const enfSel = document.getElementById("enfasisFilter");
  const selectedEnfId = (plan.emphases && plan.emphases.length > 0 && enfSel) ? (enfSel.value || "all") : "all";
  const selectedEnfObj = selectedEnfId !== "all"
    ? (plan.emphases || []).find(e => e.id === selectedEnfId)
    : null;
  const activeCycles = [
    ...(plan.cycles || []),
    ...(selectedEnfObj ? (selectedEnfObj.cycles || []) : [])
  ];

  if (targetIdx < 0 || targetIdx >= activeCycles.length) return;
  if (!passedMap[plan.id]) passedMap[plan.id] = [];
  const currentSet = new Set(passedMap[plan.id]);

  for (let i = 0; i <= targetIdx; i++) {
    getCycleCourseCodes(activeCycles[i]).forEach(code => currentSet.add(code));
  }

  passedMap[plan.id] = Array.from(currentSet);
  saveProgress();
  clearHighlights();
  renderActivePlan();
  showToast(`Aprobados todos los cursos hasta el Ciclo ${activeCycles[targetIdx].roman}.`);
}

function updateProgressUI() {
  const plan = getActivePlan();
  const statusSets = getCourseStatusSets(plan.id);
  const enfSel = document.getElementById("enfasisFilter");
  const selectedEnfId = (plan.emphases && plan.emphases.length > 0 && enfSel) ? (enfSel.value || "all") : "all";
  const selectedEnfObj = selectedEnfId !== "all"
    ? (plan.emphases || []).find(e => e.id === selectedEnfId)
    : null;
  const activeCycles = [
    ...(plan.cycles || []),
    ...(selectedEnfObj ? (selectedEnfObj.cycles || []) : [])
  ];
  let totalCred = 0;
  let passedCred = 0;
  activeCycles.forEach(cyc => {
    (cyc.courses || []).forEach(c => {
      totalCred += (Number(c.cred) || 0);
      passedCred += getPassedCreditsForCourse(c, statusSets.passed);
    });
  });
  const pct = totalCred > 0 ? Math.round((passedCred / totalCred) * 100) : 0;
  document.getElementById("progressText").textContent = `${passedCred} / ${totalCred} créditos (${pct}%)`;
  document.getElementById("progressBarFill").style.width = `${pct}%`;

  // Actualizar opciones del selector rápido "Aprobar hasta ciclo..."
  const bulkSel = document.getElementById("bulkApproveSelect");
  if (bulkSel) {
    bulkSel.innerHTML = `<option value="">Aprobar hasta ciclo...</option>` +
      activeCycles.map((cyc, idx) => `<option value="${idx}">Hasta Ciclo ${cyc.roman}</option>`).join("");
  }
}

/**
 * Resalta en la malla los requisitos, correquisitos y cursos desbloqueados
 * al seleccionar un curso en el modo de dependencias.
 */
function highlightCourse(pillEl) {
  const code = pillEl.dataset.code;
  if (activeSelectedCode === code) {
    clearHighlights();
    return;
  }

  clearHighlights();
  activeSelectedCode = code;

  const reqs = pillEl.dataset.req ? pillEl.dataset.req.split(",").filter(Boolean) : [];
  const cos = pillEl.dataset.co ? pillEl.dataset.co.split(",").filter(Boolean) : [];
  const unlockedCodes = new Set();

  document.querySelectorAll(".course-pill").forEach(p => {
    const pCode = p.dataset.code;
    const pReqs = p.dataset.req ? p.dataset.req.split(",").filter(Boolean) : [];
    const pCos = p.dataset.co ? p.dataset.co.split(",").filter(Boolean) : [];

    if (pCode === code) {
      p.classList.add("is-selected");
    } else if (reqs.includes(pCode)) {
      p.classList.add("is-req");
    } else if (cos.includes(pCode)) {
      p.classList.add("is-co");
    } else if (pReqs.includes(code) || pCos.includes(code)) {
      p.classList.add("is-unlock");
      unlockedCodes.add(pCode);
    } else {
      p.classList.add("is-dimmed");
    }
  });

  const equivText = pillEl.dataset.equiv ? ` &nbsp;|&nbsp; <span class="text-amber-300 font-semibold">${pillEl.dataset.equiv}</span>` : "";
  const banner = document.getElementById("selectionBanner");
  document.getElementById("selectionInfo").innerHTML = `
    <strong>${code} · ${pillEl.dataset.name}</strong> &nbsp;|&nbsp;
    <span>Requisitos: <strong>${reqs.length ? reqs.join(", ") : "Ninguno"}</strong></span> &nbsp;|&nbsp;
    <span>Correquisitos: <strong>${cos.length ? cos.join(", ") : "Ninguno"}</strong></span> &nbsp;|&nbsp;
    <span>Desbloquea: <strong>${unlockedCodes.size ? Array.from(unlockedCodes).join(", ") : "Ninguno directo"}</strong></span>${equivText}
  `;
  banner.classList.remove("hidden");
}

function attachCourseClickHandlers() {
  document.querySelectorAll(".course-pill").forEach(pill => {
    pill.addEventListener("click", (e) => {
      if (isEditMode) {
        openCourseModal(
          pill.dataset.scope,
          Number(pill.dataset.enf),
          Number(pill.dataset.cyc),
          Number(pill.dataset.idx)
        );
      } else if (clickMode === "progress") {
        const partEl = e.target.closest("[data-part-code]");
        const targetCode = partEl ? partEl.dataset.partCode : pill.dataset.code;
        const targetName = partEl
          ? (partEl.querySelector(".course-name")?.textContent || targetCode)
          : pill.dataset.name;
        const statusSets = getCourseStatusSets(getActivePlan().id);

        // Si ya está aprobado, se desmarca directamente; si no, se verifican requisitos faltantes
        if (statusSets.passed.has(targetCode)) {
          togglePassedCourse(targetCode);
        } else {
          const missing = getMissingPrereqs(pill, statusSets);
          if (missing.length > 0) {
            showMissingPrereqs(pill, targetCode, targetName, missing);
          } else {
            togglePassedCourse(targetCode);
          }
        }
      } else {
        highlightCourse(pill);
      }
    });
  });
}

/* =========================================================================
   5. CRUD DE CURSOS, CICLOS Y PLANES
   ========================================================================= */
function getCycleArray(plan, scope, enfIdx) {
  return scope === "common" ? plan.cycles : plan.emphases[enfIdx].cycles;
}

function openCourseModal(scope, enfIdx, cycIdx, courseIdx) {
  editingCourseTarget = { scope, enfIdx, cycIdx, courseIdx };
  const plan = getActivePlan();
  const cycles = getCycleArray(plan, scope, enfIdx);
  const isNew = courseIdx === -1;

  document.getElementById("modalCourseTitle").textContent = isNew
    ? `Agregar Curso al Ciclo ${cycles[cycIdx].roman}`
    : `Editar Curso (Ciclo ${cycles[cycIdx].roman})`;

  const course = isNew
    ? { code: "", name: "", cred: 3, req: [], co: [], equiv: "" }
    : cycles[cycIdx].courses[courseIdx];

  document.getElementById("cCode").value = course.code || "";
  document.getElementById("cName").value = course.name || "";
  document.getElementById("cCred").value = course.cred ?? 3;
  document.getElementById("cReq").value = (course.req || []).join(", ");
  document.getElementById("cCo").value = (course.co || []).join(", ");
  document.getElementById("cEquiv").value = course.equiv || "";

  document.getElementById("btnDeleteCourse").classList.toggle("hidden", isNew);
  document.getElementById("btnMoveCourseLeft").classList.toggle("hidden", isNew);
  document.getElementById("btnMoveCourseRight").classList.toggle("hidden", isNew);

  openModal("modalCourse");
}

function parseCodeList(str) {
  return str.split(/[,;]+/).map(s => s.trim().toUpperCase()).filter(Boolean);
}

function addNewCycle(scope, enfIdx) {
  const plan = getActivePlan();
  const cycles = getCycleArray(plan, scope, enfIdx);
  const nextRoman = ROMAN_NUMERALS[cycles.length] || String(cycles.length + 1);
  cycles.push({ roman: nextRoman, courses: [] });
  savePlans();
  renderActivePlan();
  showToast(`Ciclo ${nextRoman} agregado.`);
}

function deleteCycle(scope, enfIdx, cycIdx) {
  const plan = getActivePlan();
  const cycles = getCycleArray(plan, scope, enfIdx);
  if (cycles.length <= 1) {
    showToast("El plan debe tener al menos un ciclo.");
    return;
  }
  askConfirm("Eliminar ciclo", `¿Seguro que deseas eliminar el Ciclo ${cycles[cycIdx].roman} y todos sus cursos?`, () => {
    cycles.splice(cycIdx, 1);
    savePlans();
    renderActivePlan();
    showToast("Ciclo eliminado.");
  });
}

function askConfirm(title, msg, onConfirm) {
  document.getElementById("confirmTitle").textContent = title;
  document.getElementById("confirmMessage").textContent = msg;
  const btn = document.getElementById("btnConfirmAction");
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener("click", () => {
    closeModal("modalConfirm");
    onConfirm();
  });
  openModal("modalConfirm");
}

/* =========================================================================
   6. EXPORTADOR A ARCHIVO HTML AUTÓNOMO E INTERACTIVO (.html)
   ========================================================================= */
function generateStandaloneHTML(plan) {
  const safeJson = JSON.stringify(plan).replace(/<\/script>/gi, "<\\/script>");
  const pageTitle = (plan.title || "Plan de Estudios").replace(/</g, "&lt;");

  return `<!DOCTYPE html>
<!--
Malla Curricular Interactiva · Generada con el portal de Troms
Copyright (c) 2026 Troms · Licencia CC BY-NC-SA 4.0 (Uso libre no comercial con crédito)
-->
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="author" content="Troms" />
<title>${pageTitle}</title>
<style>
:root {
  --bg-app: #f1f5f9; --bg-sheet: #ffffff; --ink-main: #111827; --border-course: #1f2937;
  --accent-co: #1d4ed8; --accent-co-bg: #eff6ff; --accent-co-border: #bfdbfe;
  --hl-selected-bg: #1e293b; --hl-req-bg: #fef3c7; --hl-req-border: #d97706;
  --hl-co-bg: #dbeafe; --hl-co-border: #2563eb; --hl-unlock-bg: #d1fae5; --hl-unlock-border: #059669;
  --hl-passed-bg: #ecfdf5; --hl-passed-border: #10b981;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; background: var(--bg-app); color: var(--ink-main); padding: 18px 14px 40px; line-height: 1.25; }
.toolbar { max-width: 1220px; margin: 0 auto 14px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; box-shadow: 0 2px 8px rgba(15,23,42,.05); }
.btn { font-family: inherit; font-size: 12px; font-weight: 600; padding: 6px 12px; border-radius: 8px; border: 1px solid #cbd5e1; background: #fff; color: #1e293b; cursor: pointer; }
.btn.active { background: #0f172a; color: #fff; border-color: #0f172a; }
.select { font-family: inherit; font-size: 12px; padding: 6px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; }
.banner { max-width: 1220px; margin: 0 auto 14px; background: #0f172a; color: #fff; border-radius: 10px; padding: 10px 16px; display: none; align-items: center; justify-content: space-between; gap: 10px; font-size: 12px; }
.banner.visible { display: flex; }
.sheet { max-width: 1220px; margin: 0 auto 22px; background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 26px; box-shadow: 0 4px 18px rgba(15,23,42,.05); overflow-x: auto; }
.doc-header { text-align: center; margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1.5px solid #e5e7eb; }
.doc-header .inst { font-size: 12.5px; font-weight: 700; text-transform: uppercase; color: #374151; }
.doc-header h1 { font-size: 17px; font-weight: 800; text-transform: uppercase; margin: 4px 0; }
.doc-header .meta { font-size: 12px; color: #4b5563; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
.grid-top-labels, .cycle-row, .milestone-divider { display: grid; grid-template-columns: 36px 1fr 94px; align-items: center; min-width: 860px; }
.credits-col-title { text-align: center; font-size: 11px; font-weight: 700; color: #374151; }
.cycle-row { padding: 6px 0 10px; }
.cycle-roman { font-family: Georgia, serif; font-size: 16px; font-weight: 700; text-align: center; align-self: end; padding-bottom: 24px; }
.cyc-chk-btn { display: none; margin-top: 4px; padding: 2px 6px; border-radius: 999px; font-family: sans-serif; font-size: 10px; font-weight: 700; border: 1px solid #cbd5e1; background: #fff; color: #475569; cursor: pointer; }
.cyc-chk-btn.done { background: #10b981; border-color: #059669; color: #fff; }
body:not(.prog-mode) .cyc-chk-btn { display: none !important; }
body.prog-mode .cyc-chk-btn { display: inline-block; }
.cycle-courses { display: grid; grid-template-columns: repeat(var(--cols, 6), minmax(0, 1fr)); gap: 10px; align-items: end; }
.cycle-credits { text-align: center; font-size: 15px; font-weight: 700; align-self: end; padding-bottom: 24px; }
.course-slot { display: flex; flex-direction: column; align-items: center; justify-content: flex-end; min-width: 0; }
.req-block { width: 100%; min-height: 24px; display: flex; align-items: flex-end; justify-content: center; margin-bottom: 2px; }
.req-inner { display: inline-flex; align-items: flex-end; max-width: 100%; }
.req-text-stack { display: flex; flex-direction: column; align-items: flex-end; text-align: right; font-size: 9.5px; line-height: 1.15; font-weight: 600; padding-right: 4px; padding-bottom: 4px; }
.co-badge { color: var(--accent-co); background: var(--accent-co-bg); border: 1px solid var(--accent-co-border); border-radius: 3px; padding: 0 3px; margin-top: 1px; font-weight: 700; font-size: 9px; }
.equiv-note { font-size: 9px; font-weight: 700; color: #92400e; background: #fef3c7; border: 1px solid #fde68a; border-radius: 4px; padding: 0 4px; margin-top: 2px; display: none; }
body.show-equiv .equiv-note { display: inline-block; }
.elbow-arrow { width: 14px; height: 18px; flex-shrink: 0; margin-bottom: -2px; }
.course-pill { width: 100%; min-height: 68px; border: 1.8px solid var(--border-course); border-radius: 34px; background: #fff; padding: 7px 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; cursor: pointer; position: relative; transition: .12s; }
.course-pill.is-split { padding: 0; overflow: hidden; min-height: 80px; }
.course-split-top, .course-split-bottom { width: 100%; padding: 5px 9px; display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; }
.course-split-bottom { border-top: 1.6px solid var(--border-course); }
.course-split-top.is-passed, .course-split-bottom.is-passed { background: var(--hl-passed-bg); }
.course-split-top.is-missing-req, .course-split-bottom.is-missing-req { background: #fee2e2; box-shadow: inset 0 0 0 2px #dc2626; }
.course-pill.is-selected .course-split-top, .course-pill.is-selected .course-split-bottom, .course-pill.is-req .course-split-top, .course-pill.is-req .course-split-bottom, .course-pill.is-co .course-split-top, .course-pill.is-co .course-split-bottom, .course-pill.is-unlock .course-split-top, .course-pill.is-unlock .course-split-bottom { background: transparent; }
.course-pill.is-selected .course-split-bottom { border-top-color: rgba(255,255,255,.4); }
.course-pill.is-req .course-split-bottom { border-top-color: var(--hl-req-border); }
.course-pill.is-co .course-split-bottom { border-top-color: var(--hl-co-border); }
.course-pill.is-unlock .course-split-bottom { border-top-color: var(--hl-unlock-border); }
.course-pill.is-passed .course-split-bottom { border-top-color: var(--hl-passed-border); }
.course-pill:hover { transform: translateY(-1px); box-shadow: 0 4px 10px rgba(15,23,42,.1); }
.course-code { font-size: 10.5px; font-weight: 800; margin-bottom: 2px; }
.course-name { font-size: 10px; line-height: 1.15; color: #1f2937; }
.course-cred { font-size: 10px; font-weight: 700; margin-top: 2px; }
.course-pill.is-selected { background: var(--hl-selected-bg); border-color: var(--hl-selected-bg); color: #fff; }
.course-pill.is-selected .course-name { color: #e2e8f0; }
.course-pill.is-req { background: var(--hl-req-bg); border-color: var(--hl-req-border); border-width: 2.2px; }
.course-pill.is-co { background: var(--hl-co-bg); border-color: var(--hl-co-border); border-width: 2.2px; }
.course-pill.is-unlock { background: var(--hl-unlock-bg); border-color: var(--hl-unlock-border); border-width: 2.2px; }
.course-pill.is-passed { background: var(--hl-passed-bg); border-color: var(--hl-passed-border); border-width: 2.2px; }
.course-pill.is-missing-req { background: #fee2e2; border-color: #dc2626; border-width: 2.4px; box-shadow: 0 0 0 3px rgba(220,38,38,.22); }
.course-pill.is-blocked-target { border-color: #f59e0b; border-width: 2.4px; box-shadow: 0 0 0 3px rgba(245,158,11,.25); }
.course-pill.is-dimmed { opacity: 0.32; }
.passed-check { position: absolute; top: 4px; right: 10px; font-size: 11px; font-weight: 800; color: #059669; }
.dashed-line-wrap { grid-column: 1 / 3; display: flex; align-items: center; gap: 10px; }
.dashed-line { flex: 1; border-top: 1.8px dashed #374151; }
.milestone-tag { font-size: 10px; font-weight: 800; text-transform: uppercase; background: #f8fafc; border: 1px solid #cbd5e1; padding: 2px 8px; border-radius: 999px; }
.diamond-cell { display: flex; justify-content: center; }
.diamond-box { width: 56px; height: 56px; position: relative; display: flex; align-items: center; justify-content: center; }
.diamond-box::before { content: ""; position: absolute; width: 40px; height: 40px; border: 1.6px solid #111827; background: #fff; transform: rotate(45deg); }
.diamond-label { position: relative; z-index: 1; font-size: 8.5px; font-weight: 800; text-align: center; }
.section-banner { display: flex; justify-content: space-between; border-bottom: 2px solid #111827; padding-bottom: 6px; margin-bottom: 12px; }
.section-banner h2 { font-size: 14px; font-weight: 800; text-transform: uppercase; }
.optativos-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px 26px; font-size: 11.5px; }
.opt-item { padding: 4px 0; border-bottom: 1px dotted #e2e8f0; }
.footnotes { margin-top: 14px; padding-top: 10px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #374151; line-height: 1.45; }
.legal-footer { max-width: 1220px; margin: 18px auto 0; text-align: center; font-size: 11px; color: #64748b; line-height: 1.4; }
@media screen and (max-width: 767px) {
  body { padding: 10px 8px 36px; overflow-x: hidden; }
  .sheet { padding: 14px 10px; overflow-x: visible; }
  .select { width: 100%; max-width: 100%; }
  .grid-top-labels { display: none; }
  .cycle-row { display: flex; flex-wrap: wrap; justify-content: space-between; min-width: 0; padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
  .cycle-roman { order: 1; padding: 3px 10px; margin-bottom: 10px; font-size: 13px; background: #0f172a; color: #fff; border-radius: 999px; }
  .cycle-roman::before { content: "Ciclo "; font-family: sans-serif; font-size: 11px; }
  .cycle-credits { order: 2; padding: 3px 10px; margin-bottom: 10px; font-size: 12px; background: #f1f5f9; border: 1px solid #e2e8f0; border-radius: 999px; }
  .cycle-credits::after { content: " créd."; }
  .cycle-courses { order: 3; width: 100%; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .course-pill { border-radius: 20px; min-height: 64px; padding: 8px 6px; }
  .course-pill.is-split { padding: 0; min-height: 76px; }
  .milestone-divider { display: flex; flex-direction: column; min-width: 0; margin: 10px 0; }
  .dashed-line-wrap { width: 100%; }
  .diamond-cell { display: none; }
  .optativos-grid { grid-template-columns: 1fr; }
  .banner.visible { position: fixed; bottom: 10px; left: 10px; right: 10px; z-index: 45; margin: 0; box-shadow: 0 10px 25px rgba(15,23,42,.35); }
}
@media print { @page { size: letter landscape; margin: 0.7cm; } body { background: #fff; padding: 0; } .no-print { display: none !important; } .sheet { border: none; box-shadow: none; margin: 0; padding: 0; page-break-after: always; } .sheet:last-of-type { page-break-after: auto; } .co-badge, .course-pill.is-passed { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style>
</head>
<body>
<div class="toolbar no-print">
<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
  <button id="mDeps" class="btn active">Malla Curricular</button>
  <button id="mProg" class="btn">Marcar Aprobados</button>
  <select id="enfSel" class="select" style="display:none;"></select>
  <button id="eqBtn" class="btn" style="display:none;">Equivalencias / Transición</button>
</div>
<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px;">
  <span id="progLbl" style="display:none;font-weight:700;color:#059669;"></span>
  <button class="btn active" onclick="window.print()">Imprimir / PDF</button>
</div>
</div>
<div id="selBanner" class="banner no-print"><div id="selInfo"></div><button class="btn" id="clrSel">Limpiar</button></div>
<div id="app"></div>
<footer class="legal-footer no-print">
<strong>© 2026 Troms · Licencia CC BY-NC-SA 4.0</strong> (Uso libre no comercial con crédito).<br/>
Herramienta independiente creada para la comunidad estudiantil. Los planes de estudio oficiales pertenecen a la Universidad de Costa Rica (UCR).
</footer>
<script>
const PLAN = ${safeJson};
    let mode = "deps", activeCode = null;
const PROG_KEY = "malla_prog_" + (PLAN.id || "plan");
let passed = new Set();
try { passed = new Set(JSON.parse(localStorage.getItem(PROG_KEY) || "[]")); } catch(e) {}
const sum = arr => (arr || []).reduce((a, c) => a + (Number(c.cred) || 0), 0);
const fmt = arr => { const l = []; for (let i = 0; i < arr.length; i += 2) l.push(arr.slice(i, i + 2).join(", ")); return l; };
const arrowSVG = '<svg class="elbow-arrow" viewBox="0 0 14 18"><path d="M 0 3 L 8 3 L 8 13" fill="none" stroke="#111827" stroke-width="1.5"/><polygon points="4.5,11 11.5,11 8,17.5" fill="#111827"/></svg>';
function splitLab(c){
  if(c.lab && c.lab.code){
    const lcr = Number(c.lab.cred) || 1;
    return { mc: c.code, mn: c.name, mcr: Math.max(0, (Number(c.cred)||0) - lcr), lc: c.lab.code, ln: c.lab.name || ("Lab. " + c.name), lcr };
  }
  const m = (c.name || "").match(/^(.+?)\\s*\\+\\s*Lab\\.?\\s+([A-Z]{1,4}-?\\d{3,4})$/i);
  if(!m) return null;
  const tot = Number(c.cred) || 0, lcr = tot > 1 ? 1 : 0;
  return { mc: c.code, mn: m[1].trim(), mcr: Math.max(0, tot - lcr), lc: m[2].trim().toUpperCase(), ln: "Lab. " + m[1].trim(), lcr };
}
function courseHTML(c){
  const hasR = c.req && c.req.length, hasC = c.co && c.co.length, hasE = Boolean(c.equiv);
  let top = '<div class="req-block"></div>';
  if(hasR || hasC){
    const rl = hasR ? fmt(c.req).map(x=>'<span>'+x+'</span>').join("") : "";
    const cl = hasC ? fmt(c.co).map(x=>'<span class="co-badge">CO: '+x+'</span>').join("") : "";
    const eq = hasE ? '<span class="equiv-note">'+c.equiv+'</span>' : "";
    top = '<div class="req-block"><div class="req-inner"><div class="req-text-stack">'+rl+cl+eq+'</div>'+arrowSVG+'</div></div>';
  } else if(hasE){
    top = '<div class="req-block"><span class="equiv-note">'+c.equiv+'</span></div>';
  }
  const sp = splitLab(c);
  let outerCls = "", outerChk = "", body = "";
  if(sp){
    const mp = passed.has(sp.mc), lp = passed.has(sp.lc);
    if(mp && lp) outerCls = "is-passed";
    body = '<div class="course-split-top '+(mp?'is-passed':'')+'" data-part-code="'+sp.mc+'">'+(mp?'<span class="passed-check">✓</span>':'')+'<div class="course-code">'+sp.mc+'</div><div class="course-name">'+sp.mn+'</div><div class="course-cred">('+sp.mcr+')</div></div><div class="course-split-bottom '+(lp?'is-passed':'')+'" data-part-code="'+sp.lc+'">'+(lp?'<span class="passed-check">✓</span>':'')+'<div class="course-code">'+sp.lc+'</div><div class="course-name">'+sp.ln+'</div><div class="course-cred">('+sp.lcr+')</div></div>';
  } else {
    const p = passed.has(c.code);
    if(p){ outerCls = "is-passed"; outerChk = '<span class="passed-check">✓</span>'; }
    body = '<div class="course-code">'+c.code+'</div><div class="course-name">'+c.name+'</div><div class="course-cred">('+c.cred+')</div>';
  }
  return '<div class="course-slot">'+top+'<div class="course-pill '+outerCls+(sp?' is-split':'')+'" data-code="'+c.code+'" data-name="'+(c.name||"").replace(/"/g,"&quot;")+'" data-req="'+(c.req||[]).join(",")+'" data-co="'+(c.co||[]).join(",")+'">'+outerChk+body+'</div></div>';
}
function cycHTML(cyc, scope, eIdx, cIdx){
  const cols = Math.max((cyc.courses||[]).length, 5);
  const codes = [];
  (cyc.courses||[]).forEach(c => { const sp = splitLab(c); if(sp) codes.push(sp.mc, sp.lc); else if(c.code) codes.push(c.code); });
  const done = codes.length > 0 && codes.every(cd => passed.has(cd));
  let h = '<div class="cycle-row"><div class="cycle-roman"><div>'+cyc.roman+'</div><button type="button" class="cyc-chk-btn no-print '+(done?'done':'')+'" onclick="toggleCyc(\\''+scope+'\\','+eIdx+','+cIdx+')">'+(done?'✓ Listo':'✓ Todo')+'</button></div><div class="cycle-courses" style="--cols:'+cols+'">'+(cyc.courses||[]).map(courseHTML).join("")+'</div><div class="cycle-credits">'+sum(cyc.courses)+'</div></div>';
  if(cyc.milestoneAfter) h += '<div class="milestone-divider"><div class="dashed-line-wrap"><div class="dashed-line"></div><span class="milestone-tag">'+cyc.milestoneAfter.tag+'</span><div class="dashed-line"></div></div><div class="diamond-cell"><div class="diamond-box"><span class="diamond-label">'+cyc.milestoneAfter.diamond+'</span></div></div></div>';
  return h;
}
function toggleCyc(scope, eIdx, cIdx){
  const cyc = scope === "common" ? (PLAN.cycles||[])[cIdx] : ((PLAN.emphases||[])[eIdx]?.cycles||[])[cIdx];
  if(!cyc) return;
  const codes = [];
  (cyc.courses||[]).forEach(c => { const sp = splitLab(c); if(sp) codes.push(sp.mc, sp.lc); else if(c.code) codes.push(c.code); });
  const all = codes.every(cd => passed.has(cd));
  codes.forEach(cd => all ? passed.delete(cd) : passed.add(cd));
  localStorage.setItem(PROG_KEY, JSON.stringify([...passed]));
  clearHL(); render();
}
function render(){
  const selEnf = document.getElementById("enfSel").value || "all";
  const totCommon = (PLAN.cycles||[]).reduce((a,c)=>a+sum(c.courses),0);
  const enfObj = selEnf !== "all" ? (PLAN.emphases||[]).find(e=>e.id===selEnf) : null;
  const totEnf = enfObj ? (enfObj.cycles||[]).reduce((a,c)=>a+sum(c.courses),0) : 0;
  const activeCycles = [...(PLAN.cycles||[]), ...(enfObj ? (enfObj.cycles||[]) : [])];
  const totCred = totCommon + totEnf;
  let earned = 0;
  activeCycles.forEach(cy=>(cy.courses||[]).forEach(c=>{ const sp=splitLab(c); if(sp){ if(passed.has(sp.mc)) earned+=sp.mcr; if(passed.has(sp.lc)) earned+=sp.lcr; } else if(passed.has(c.code)) earned+=(Number(c.cred)||0); }));
  document.getElementById("progLbl").textContent = earned+" / "+totCred+" créd. ("+(totCred?Math.round(earned/totCred*100):0)+"%)";
  const credTxt = enfObj ? (totCommon + " común + " + totEnf + " énfasis = " + totCred) : String(totCred);
  let html = '<section class="sheet"><header class="doc-header"><div class="inst">'+(PLAN.institution||"")+'</div><h1>'+PLAN.title+'</h1><div class="meta">'+(PLAN.subtitle?'<span>'+PLAN.subtitle+'</span>':'')+'<span><strong>Créditos:</strong> '+credTxt+'</span></div></header><div class="grid-top-labels"><div></div><div></div><div class="credits-col-title"># créditos<br/>por ciclo</div></div>'+(PLAN.cycles||[]).map((c,i)=>cycHTML(c,"common",-1,i)).join("")+(PLAN.footnotes&&PLAN.footnotes.length?'<div class="footnotes">'+PLAN.footnotes.map(f=>'<p>'+f+'</p>').join("")+'</div>':'')+'</section>';
  if(PLAN.emphases && PLAN.emphases.length){
    html += '<section class="sheet"><header class="doc-header"><div class="inst">'+(PLAN.institution||"")+'</div><h1>Énfasis / Licenciatura</h1></header>'+PLAN.emphases.map((e,ei)=>{
      if(selEnf!=="all" && selEnf!==e.id) return "";
      const enfNotes = (e.footnotes && e.footnotes.length) ? '<div class="footnotes">'+e.footnotes.map(f=>'<p>'+f+'</p>').join("")+'</div>' : '';
      return '<div style="margin-bottom:20px;"><div class="section-banner"><h2>'+e.title+'</h2><span>'+((e.cycles||[]).reduce((a,c)=>a+sum(c.courses),0))+' créditos</span></div><div class="grid-top-labels"><div></div><div></div><div class="credits-col-title"># créditos<br/>por ciclo</div></div>'+(e.cycles||[]).map((c,ci)=>cycHTML(c,"enf",ei,ci)).join("")+enfNotes+'</div>';
    }).join("")+'</section>';
  }
  if(PLAN.optatives && PLAN.optatives.length){
    html += '<section class="sheet"><header class="doc-header"><div class="inst">'+(PLAN.institution||"")+'</div><h1>'+(PLAN.optativesTitle||"Cursos Optativos")+'</h1></header><div class="optativos-grid">'+PLAN.optatives.map(o=>'<div class="opt-item"><strong>'+o.code+'</strong> '+o.name+' <em>('+(o.req?'req. '+o.req:'sin req.')+')</em></div>').join("")+'</div></section>';
  }
  document.getElementById("app").innerHTML = html;
  document.querySelectorAll(".course-pill").forEach(p=>p.addEventListener("click", ev=>onPillClick(p, ev)));
}

function clearHL(){ activeCode=null; document.querySelectorAll(".course-pill").forEach(e=>e.classList.remove("is-selected","is-req","is-co","is-unlock","is-dimmed","is-missing-req","is-blocked-target")); document.querySelectorAll(".course-split-top,.course-split-bottom").forEach(e=>e.classList.remove("is-missing-req")); document.getElementById("selBanner").classList.remove("visible"); }
function getLookup(){
  const m=new Map(), add=cycs=>(cycs||[]).forEach(cy=>(cy.courses||[]).forEach(c=>{ const sp=splitLab(c); if(sp){ m.set(sp.mc,{isSplit:true,mc:sp.mc,mn:sp.mn,lc:sp.lc,ln:sp.ln}); m.set(sp.lc,{isSplit:false,code:sp.lc,name:sp.ln}); } else { m.set(c.code,{isSplit:false,code:c.code,name:c.name}); } }));
  add(PLAN.cycles); (PLAN.emphases||[]).forEach(e=>add(e.cycles)); return m;
}
function forcePass(tCode){ passed.add(tCode); localStorage.setItem(PROG_KEY, JSON.stringify([...passed])); clearHL(); render(); }
function onPillClick(el, e){
  const code = el.dataset.code;
  if(mode==="progress"){
    const part=e && e.target.closest("[data-part-code]");
    const tCode=part?part.dataset.partCode:code;
    const tName=part?(part.querySelector(".course-name")?.textContent||tCode):el.dataset.name;
    if(passed.has(tCode)){ passed.delete(tCode); localStorage.setItem(PROG_KEY, JSON.stringify([...passed])); clearHL(); render(); return; }
    const reqs=el.dataset.req?el.dataset.req.split(",").filter(Boolean):[];
    const lkp=getLookup(), miss=[], seen=new Set();
    const pushM=(c,n)=>{ if(!seen.has(c)){ seen.add(c); miss.push({c,n}); } };
    reqs.forEach(rc=>{ const en=lkp.get(rc); if(en && en.isSplit){ if(!passed.has(en.mc)) pushM(en.mc,en.mn); if(!passed.has(en.lc)) pushM(en.lc,en.ln); } else if(!passed.has(rc)) pushM(rc,en?en.name:rc); });
    if(miss.length){
      clearHL(); el.classList.add("is-blocked-target");
      miss.forEach(m=>{ const pns=document.querySelectorAll('[data-part-code="'+m.c+'"]'); if(pns.length) pns.forEach(n=>n.classList.add("is-missing-req")); else document.querySelectorAll('.course-pill[data-code="'+m.c+'"]').forEach(n=>n.classList.add("is-missing-req")); });
      document.getElementById("selInfo").innerHTML = '<strong style="color:#fcd34d;">Faltan requisitos para '+tCode+' ('+tName+'):</strong> '+miss.map(m=>'<span style="background:rgba(239,68,68,.25);border:1px solid rgba(248,113,113,.5);padding:1px 5px;border-radius:4px;margin-right:4px;">'+m.c+' · '+m.n+'</span>').join("")+' <button class="btn" style="background:#059669;color:#fff;border-color:#059669;padding:2px 8px;margin-left:4px;" onclick="forcePass(\\''+tCode+'\\')">Marcar aprobado igual</button>';
      document.getElementById("selBanner").classList.add("visible");
      return;
    }
    passed.add(tCode); localStorage.setItem(PROG_KEY, JSON.stringify([...passed])); clearHL(); render(); return;
  }
  if(activeCode===code){ clearHL(); return; }
  clearHL(); activeCode=code;
  const r=el.dataset.req?el.dataset.req.split(",").filter(Boolean):[], co=el.dataset.co?el.dataset.co.split(",").filter(Boolean):[], un=new Set();
  document.querySelectorAll(".course-pill").forEach(p=>{
    const pc=p.dataset.code, pr=p.dataset.req?p.dataset.req.split(",").filter(Boolean):[], pco=p.dataset.co?p.dataset.co.split(",").filter(Boolean):[];
    if(pc===code) p.classList.add("is-selected");
    else if(r.includes(pc)) p.classList.add("is-req");
    else if(co.includes(pc)) p.classList.add("is-co");
    else if(pr.includes(code)||pco.includes(code)){ p.classList.add("is-unlock"); un.add(pc); }
    else p.classList.add("is-dimmed");
  });
  document.getElementById("selInfo").innerHTML = "<strong>"+code+" · "+el.dataset.name+"</strong> | Req: <strong>"+(r.join(", ")||"Ninguno")+"</strong> | CO: <strong>"+(co.join(", ")||"Ninguno")+"</strong> | Desbloquea: <strong>"+([...un].join(", ")||"Ninguno")+"</strong>";
  document.getElementById("selBanner").classList.add("visible");
}
if(JSON.stringify(PLAN).includes('"equiv":')){ const b=document.getElementById("eqBtn"); b.style.display="inline-block"; b.onclick=()=>document.body.classList.toggle("show-equiv"); }
if(PLAN.emphases && PLAN.emphases.length){ const s=document.getElementById("enfSel"); s.style.display="inline-block"; s.innerHTML='<option value="all">Todos los énfasis</option>'+PLAN.emphases.map(e=>'<option value="'+e.id+'">'+e.title+'</option>').join(""); s.onchange=render; }
document.getElementById("mDeps").onclick=()=>{ mode="deps"; document.body.classList.remove("prog-mode"); document.getElementById("mDeps").classList.add("active"); document.getElementById("mProg").classList.remove("active"); document.getElementById("progLbl").style.display="none"; clearHL(); };
document.getElementById("mProg").onclick=()=>{ mode="progress"; document.body.classList.add("prog-mode"); document.getElementById("mProg").classList.add("active"); document.getElementById("mDeps").classList.remove("active"); document.getElementById("progLbl").style.display="inline"; clearHL(); };
document.getElementById("clrSel").onclick=clearHL;
render();
<\/script>
</body>
</html>`;
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function slugify(str) {
  return (str || "plan").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40);
}

/* =========================================================================
   7. EVENTOS DE LA INTERFAZ PRINCIPAL
   ========================================================================= */
function initEvents() {
  const openSearch = () => {
    document.getElementById("planSearchInput").value = "";
    setSearchStatusFilter("vigente");
    openModal("modalSearchPlans");
    setTimeout(() => document.getElementById("planSearchInput").focus(), 40);
  };

  document.getElementById("btnOpenSearch").addEventListener("click", openSearch);
  document.getElementById("btnGoHome").addEventListener("click", showHomeView);
  document.getElementById("planSearchInput").addEventListener("input", renderSearchResults);

  // Conectar botones de filtro (Todos / Vigentes / En transición / Históricos) en el buscador rápido
  document.querySelectorAll("#modalSearchPlans .status-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      setSearchStatusFilter(btn.dataset.status || "all");
    });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
      e.preventDefault();
      setAdminMode(!isAdminMode, true);
    } else if (e.key === "Escape") {
      ["modalSearchPlans", "modalNewPlan", "modalCourse", "modalPlanMeta", "modalConfirm", "modalAddHistoryCourse", "modalAddPlannerGroup", "modalImportSchedulePDF"].forEach(closeModal);
    }
  });

  // Salir de Modo Admin y limpiar ?admin=1 de la barra de direcciones
  document.getElementById("btnExitAdmin").addEventListener("click", () => {
    setAdminMode(false, true);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("admin")) {
        url.searchParams.delete("admin");
        window.history.replaceState({}, "", url.toString());
      }
    } catch (e) {}
  });

  // Acceso discreto para celular o archivo local: 5 clics rápidos sobre el título
  // Modo de clic: Dependencias vs Progreso vs Historial vs Planificador de Matrícula
  const setViewMode = (mode) => {
    clickMode = mode;
    document.body.classList.toggle("progress-mode", mode === "progress");
    const btns = {
      deps: document.getElementById("modeDepsBtn"),
      progress: document.getElementById("modeProgressBtn"),
      history: document.getElementById("modeHistoryBtn"),
      planner: document.getElementById("modePlannerBtn")
    };
    Object.entries(btns).forEach(([k, btn]) => {
      if (!btn) return;
      if (k === mode) {
        btn.classList.add("bg-white", "text-slate-900", "shadow-sm");
        btn.classList.remove("text-slate-600");
      } else {
        btn.classList.remove("bg-white", "text-slate-900", "shadow-sm");
        btn.classList.add("text-slate-600");
      }
    });

    const isHist = mode === "history";
    const isPlanner = mode === "planner";
    document.getElementById("planContainer").classList.toggle("hidden", isHist || isPlanner);
    document.getElementById("historyContainer").classList.toggle("hidden", !isHist);
    document.getElementById("plannerContainer").classList.toggle("hidden", !isPlanner);
    document.getElementById("depsLegend").classList.toggle("hidden", mode !== "deps");
    document.getElementById("progressStats").classList.toggle("hidden", mode !== "progress");
    if (mode === "progress") document.getElementById("progressStats").classList.add("flex");

    clearHighlights();
    if (isHist) {
      renderHistoryView();
    } else if (isPlanner) {
      renderPlannerView();
    } else {
      renderActivePlan();
    }
  };

  document.getElementById("modeDepsBtn").addEventListener("click", () => setViewMode("deps"));
  document.getElementById("modeProgressBtn").addEventListener("click", () => setViewMode("progress"));
  document.getElementById("modeHistoryBtn").addEventListener("click", () => setViewMode("history"));
  document.getElementById("modePlannerBtn").addEventListener("click", () => setViewMode("planner"));

  document.getElementById("schedulePdfInput").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const statusEl = document.getElementById("pdfParseStatus");
    statusEl.className = "mb-3 px-3 py-2 rounded-xl text-xs font-semibold bg-blue-50 border border-blue-200 text-blue-800";
    statusEl.textContent = "Leyendo Guía de Horarios PDF...";
    statusEl.classList.remove("hidden");

    try {
      const lines = await extractTextLinesFromPDF(file, (p, total) => {
        statusEl.textContent = `Analizando página ${p} de ${total}...`;
      });
      lastParsedScheduleLines = lines;
      renderParsedSchedulePreview();
    } catch (err) {
      statusEl.className = "mb-3 px-3 py-2 rounded-xl text-xs font-semibold bg-red-50 border border-red-200 text-red-800";
      statusEl.textContent = err.message || "Error al leer el PDF. Intenta copiar y pegar el texto abajo.";
    }
  });

  document.getElementById("btnParseScheduleText").addEventListener("click", () => {
    const raw = (document.getElementById("scheduleTextInput").value || "").trim();
    if (!raw) {
      showToast("Pega primero el texto de la Guía de Horarios.");
      return;
    }
    lastParsedScheduleLines = raw.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    renderParsedSchedulePreview();
  });

  document.getElementById("pdfImportScope").addEventListener("change", () => {
    if (lastParsedScheduleLines.length > 0) {
      renderParsedSchedulePreview();
    }
  });

  document.getElementById("btnApplyParsedSchedule").addEventListener("click", applyParsedScheduleToPlanner);

  document.getElementById("btnSavePlannerGroup").addEventListener("click", () => {
    if (!editingGroupTarget) return;
    const number = document.getElementById("pgNumber").value.trim().toUpperCase();
    const prof = document.getElementById("pgProf").value.trim();
    if (!number) {
      showToast("Indica el número de grupo (ej. 01, 02).");
      return;
    }

    const slotRows = document.querySelectorAll("#pgSlotsContainer .pg-slot-row");
    const slots = [];
    for (const row of slotRows) {
      const days = Array.from(row.querySelectorAll(".pg-day-chk:checked")).map(el => el.value);
      const start = parseInt(row.querySelector(".pg-start").value, 10);
      const end = parseInt(row.querySelector(".pg-end").value, 10);
      if (days.length === 0) {
        showToast("Selecciona al menos un día en cada bloque de horario.");
        return;
      }
      if (end <= start) {
        showToast("La hora de fin debe ser mayor a la hora de inicio.");
        return;
      }
      slots.push({ days, start, end });
    }

    if (slots.length === 0) {
      showToast("Agrega al menos un bloque de horario para este grupo.");
      return;
    }

    const plan = getActivePlan();
    const state = getPlannerState(plan.id);
    const course = state.selectedCourses.find(c => c.code === editingGroupTarget.courseCode);
    if (!course) return;

    if (editingGroupTarget.groupId) {
      const idx = course.groups.findIndex(g => g.id === editingGroupTarget.groupId);
      if (idx >= 0) {
        course.groups[idx] = { ...course.groups[idx], number, prof, slots };
      }
    } else {
      const newId = `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
      const newGroup = { id: newId, number, prof, slots };
      course.groups.push(newGroup);
      // Si el curso no tenía grupo activo y este no choca, seleccionarlo automáticamente
      if (!course.activeGroupId && getGroupClashes(state, course.code, newGroup).length === 0) {
        course.activeGroupId = newId;
      }
    }

    plannerValidCombos = [];
    savePlanner();
    closeModal("modalAddPlannerGroup");
    renderPlannerView();
    showToast(`Grupo ${number} guardado para ${course.code}.`);
  });

  document.getElementById("btnSaveHistoryCourse").addEventListener("click", () => {
    const code = document.getElementById("hcCode").value.trim().toUpperCase();
    const name = document.getElementById("hcName").value.trim();
    if (!code || !name) {
      showToast("Escribe la sigla y el nombre del curso.");
      return;
    }
    const plan = getActivePlan();
    const cyc = (historyMap[plan.id] || []).find(c => c.id === activeHistoryCycleId);
    if (!cyc) return;

    const gradeRaw = document.getElementById("hcGrade").value.trim();
    let status = document.getElementById("hcStatus").value;
    const gradeVal = gradeRaw === "" ? "" : Number(gradeRaw);
    if (gradeVal !== "" && !isNaN(gradeVal) && status === "matriculado") {
      status = gradeVal >= 7.0 ? "aprobado" : "reprobado";
    }

    cyc.courses.push({
      code,
      name,
      cred: parseInt(document.getElementById("hcCred").value, 10) || 0,
      status,
      grade: gradeVal,
      noPondObas: document.getElementById("hcNoObas").checked,
      noPondMatricula: document.getElementById("hcNoMat").checked
    });

    saveHistory();
    closeModal("modalAddHistoryCourse");
    renderHistoryView();
    updateProgressUI();
    showToast(`Curso ${code} agregado al ${cyc.term} Ciclo ${cyc.year}.`);
  });

  document.getElementById("btnClearProgress").addEventListener("click", () => {
    const plan = getActivePlan();
    passedMap[plan.id] = [];
    saveProgress();
    renderActivePlan();
    showToast("Progreso reiniciado para este plan.");
  });

  document.getElementById("bulkApproveSelect").addEventListener("change", (e) => {
    if (e.target.value === "") return;
    const idx = parseInt(e.target.value, 10);
    e.target.value = "";
    approveUpToCycle(idx);
  });

  document.getElementById("clearSelectionBtn").addEventListener("click", clearHighlights);

  document.getElementById("enfasisFilter").addEventListener("change", renderActivePlan);
   const favBtn = document.getElementById("btnFavEnfasis");
  if (favBtn) {
    favBtn.addEventListener("click", () => {
      const plan = getActivePlan();
      const sel = document.getElementById("enfasisFilter");
      if (!plan || !sel) return;

      const val = sel.value || "all";
      if (val === "all") {
        if (favEnfasisMap[plan.id]) {
          delete favEnfasisMap[plan.id];
          saveFavEnfasis();
          showToast("Se quitó el énfasis favorito de esta carrera.");
        } else {
          showToast("Primero elige un énfasis en el menú desplegable.");
        }
      } else if (favEnfasisMap[plan.id] === val) {
        delete favEnfasisMap[plan.id];
        saveFavEnfasis();
        showToast("Se quitó el énfasis favorito de esta carrera.");
      } else {
        favEnfasisMap[plan.id] = val;
        saveFavEnfasis();
        if (!favPlans.includes(plan.id)) {
         favPlans.unshift(plan.id);
         saveFavPlans();
        }
        showToast("¡Énfasis guardado como predeterminado para esta carrera!");
      }
      syncFavEnfasisButton(plan);
    });
  }
  document.getElementById("btnToggleEquiv").addEventListener("click", (e) => {
    const on = document.body.classList.toggle("show-equiv");
    e.target.textContent = on ? "Ocultar equivalencias / transición" : "Equivalencias / Transición";
    e.target.classList.toggle("bg-amber-100", on);
    e.target.classList.toggle("border-amber-400", on);
    e.target.classList.toggle("text-amber-900", on);
  });

  document.getElementById("btnToggleEdit").addEventListener("click", (e) => {
    isEditMode = !isEditMode;
    document.body.classList.toggle("edit-mode", isEditMode);
    document.getElementById("editModeBanner").classList.toggle("hidden", !isEditMode);
    e.target.textContent = isEditMode ? "Terminar Edición" : "Editar Malla";
    e.target.classList.toggle("bg-amber-500", isEditMode);
    e.target.classList.toggle("text-slate-950", isEditMode);
    renderActivePlan();
  });

  document.getElementById("btnDownloadHTML").addEventListener("click", () => {
    const plan = getActivePlan();
    const htmlContent = generateStandaloneHTML(plan);
    downloadFile(`malla_interactiva_${slugify(plan.title)}.html`, htmlContent, "text/html;charset=utf-8");
    showToast("¡HTML interactivo descargado! Puedes abrirlo sin internet y compartirlo.");
  });

  // Importar JSON (acepta tanto 1 plan individual como un catálogo completo planes.json)
  document.getElementById("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed)) {
          const validList = parsed.filter(item => item && item.title && Array.isArray(item.cycles));
          if (validList.length === 0) {
            showToast("El archivo JSON no contiene planes válidos.");
            return;
          }
          validList.forEach(item => {
            item.id = item.id || ("plan_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6));
            item._isLocalCustom = true;
            normalizePlanMeta(item);
            const idx = plans.findIndex(p => p.id === item.id);
            if (idx >= 0) plans[idx] = item;
            else plans.push(item);
          });
          activePlanId = validList[0].id;
          savePlans();
          openPlanView(validList[0].id);
          showToast(`Catálogo importado (${validList.length} planes).`);
          return;
        }

        if (!parsed.title || !Array.isArray(parsed.cycles)) {
          showToast("El archivo JSON no tiene el formato válido de un plan.");
          return;
        }
        parsed.id = parsed.id || ("plan_" + Date.now());
        parsed._isLocalCustom = true;
        normalizePlanMeta(parsed);
        const existingIdx = plans.findIndex(p => p.id === parsed.id);
        if (existingIdx >= 0) plans[existingIdx] = parsed;
        else plans.push(parsed);
        savePlans();
        openPlanView(parsed.id);
        showToast(`Plan "${parsed.title}" importado con éxito.`);
      } catch (err) {
        showToast("Error al leer el archivo JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btnNewPlan").addEventListener("click", () => {
    document.getElementById("newPlanInst").value = "Universidad de Costa Rica";
    document.getElementById("newPlanCareerCode").value = "";
    document.getElementById("newPlanVersion").value = `Plan ${new Date().getFullYear()}`;
    document.getElementById("newPlanStatus").value = "vigente";
    document.getElementById("newPlanCode").value = "";
    document.getElementById("newPlanTitle").value = "";
    document.getElementById("newPlanQuickPaste").value = "";
    openModal("modalNewPlan");
  });

  document.getElementById("btnCreatePlanConfirm").addEventListener("click", () => {
    const title = document.getElementById("newPlanTitle").value.trim();
    if (!title) {
      showToast("Por favor escribe un nombre para la carrera o plan.");
      return;
    }
    const inst = document.getElementById("newPlanInst").value.trim();
    const careerCode = document.getElementById("newPlanCareerCode").value.trim();
    const version = document.getElementById("newPlanVersion").value.trim() || "Plan 1";
    const status = document.getElementById("newPlanStatus").value || "vigente";
    const subtitle = document.getElementById("newPlanCode").value.trim();
    const paste = document.getElementById("newPlanQuickPaste").value.trim();

    const cycleMap = new Map();
    if (paste) {
      paste.split(/\r?\n/).forEach(line => {
        if (!line.trim()) return;
        const parts = line.includes("|") ? line.split("|") : line.split("\t");
        if (parts.length < 3) return;
        const cycNum = parseInt(parts[0].trim(), 10);
        const cycKey = !isNaN(cycNum) && cycNum >= 1 ? (ROMAN_NUMERALS[cycNum - 1] || String(cycNum)) : parts[0].trim().toUpperCase();
        if (!cycleMap.has(cycKey)) cycleMap.set(cycKey, []);
        cycleMap.get(cycKey).push({
          code: (parts[1] || "CURSO").trim().toUpperCase(),
          name: (parts[2] || "Sin nombre").trim(),
          cred: parseInt((parts[3] || "3").trim(), 10) || 0,
          req: parts[4] ? parseCodeList(parts[4]) : [],
          co: parts[5] ? parseCodeList(parts[5]) : []
        });
      });
    }

    const cycles = cycleMap.size > 0
      ? Array.from(cycleMap.entries()).map(([roman, courses]) => ({ roman, courses }))
      : [{ roman: "I", courses: [] }, { roman: "II", courses: [] }];

    const newPlan = {
      id: "plan_" + Date.now(),
      careerCode,
      version,
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
      _isLocalCustom: true,
      institution: inst,
      title,
      subtitle,
      footnotes: [],
      cycles,
      emphases: [],
      optatives: []
    };

    plans.push(newPlan);
    savePlans();
    closeModal("modalNewPlan");
    openPlanView(newPlan.id);

    if (cycleMap.size === 0 && !isEditMode) {
      document.getElementById("btnToggleEdit").click();
    }
    showToast("¡Nuevo plan creado!");
  });

  document.getElementById("btnSaveCourse").addEventListener("click", () => {
    const code = document.getElementById("cCode").value.trim().toUpperCase();
    const name = document.getElementById("cName").value.trim();
    if (!code || !name) {
      showToast("La sigla y el nombre del curso son obligatorios.");
      return;
    }
    const courseObj = {
      code,
      name,
      cred: parseInt(document.getElementById("cCred").value, 10) || 0,
      req: parseCodeList(document.getElementById("cReq").value),
      co: parseCodeList(document.getElementById("cCo").value),
      equiv: document.getElementById("cEquiv").value.trim() || undefined
    };

    const plan = getActivePlan();
    const cycles = getCycleArray(plan, editingCourseTarget.scope, editingCourseTarget.enfIdx);
    const list = cycles[editingCourseTarget.cycIdx].courses;

    if (editingCourseTarget.courseIdx === -1) list.push(courseObj);
    else list[editingCourseTarget.courseIdx] = courseObj;

    savePlans();
    closeModal("modalCourse");
    renderActivePlan();
    showToast("Curso guardado.");
  });

  document.getElementById("btnDeleteCourse").addEventListener("click", () => {
    const plan = getActivePlan();
    const cycles = getCycleArray(plan, editingCourseTarget.scope, editingCourseTarget.enfIdx);
    cycles[editingCourseTarget.cycIdx].courses.splice(editingCourseTarget.courseIdx, 1);
    savePlans();
    closeModal("modalCourse");
    renderActivePlan();
    showToast("Curso eliminado.");
  });

  document.getElementById("btnMoveCourseLeft").addEventListener("click", () => {
    const { scope, enfIdx, cycIdx, courseIdx } = editingCourseTarget;
    if (courseIdx <= 0) return;
    const list = getCycleArray(getActivePlan(), scope, enfIdx)[cycIdx].courses;
    [list[courseIdx - 1], list[courseIdx]] = [list[courseIdx], list[courseIdx - 1]];
    editingCourseTarget.courseIdx--;
    savePlans();
    renderActivePlan();
  });

  document.getElementById("btnMoveCourseRight").addEventListener("click", () => {
    const { scope, enfIdx, cycIdx, courseIdx } = editingCourseTarget;
    const list = getCycleArray(getActivePlan(), scope, enfIdx)[cycIdx].courses;
    if (courseIdx >= list.length - 1) return;
    [list[courseIdx + 1], list[courseIdx]] = [list[courseIdx], list[courseIdx + 1]];
    editingCourseTarget.courseIdx++;
    savePlans();
    renderActivePlan();
  });

  document.getElementById("btnEditPlanMeta").addEventListener("click", () => {
    const p = getActivePlan();
    document.getElementById("metaInst").value = p.institution || "";
    document.getElementById("metaTitle").value = p.title || "";
    document.getElementById("metaCareerCode").value = p.careerCode || "";
    document.getElementById("metaVersion").value = p.version || "";
    document.getElementById("metaStatus").value = p.status || "vigente";
    document.getElementById("metaSubtitle").value = p.subtitle || "";
    document.getElementById("metaFootnotes").value = (p.footnotes || []).join("\n");
    openModal("modalPlanMeta");
  });

  document.getElementById("btnSavePlanMeta").addEventListener("click", () => {
    const p = getActivePlan();
    p.institution = document.getElementById("metaInst").value.trim();
    p.title = document.getElementById("metaTitle").value.trim() || p.title;
    p.careerCode = document.getElementById("metaCareerCode").value.trim();
    p.version = document.getElementById("metaVersion").value.trim();
    p.status = document.getElementById("metaStatus").value;
    p.subtitle = document.getElementById("metaSubtitle").value.trim();
    p.updatedAt = new Date().toISOString().slice(0, 10);
    p.footnotes = document.getElementById("metaFootnotes").value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    savePlans();
    closeModal("modalPlanMeta");
    renderActivePlan();
    showToast("Encabezado y versión actualizados.");
  });

  document.getElementById("btnDeletePlan").addEventListener("click", () => {
    if (plans.length <= 1) {
      showToast("Debe quedar al menos un plan en el repositorio.");
      return;
    }
    const p = getActivePlan();
    askConfirm("Eliminar plan de estudios", `¿Deseas eliminar "${p.title}" de tu biblioteca local?`, () => {
      plans = plans.filter(item => item.id !== p.id);
      activePlanId = plans[0].id;
      savePlans();
      showHomeView();
      showToast("Plan eliminado.");
    });
  });
}

/* =========================================================================
   MODO OSCURO Y RESPALDO DE AVANCE PERSONAL
   ========================================================================= */
const DARK_MODE_KEY = "mallas_ucr_dark_v1";

function applyDarkMode(enabled) {
  document.body.classList.toggle("dark-mode", Boolean(enabled));
  const btn = document.getElementById("btnToggleDark");
  if (btn) btn.textContent = enabled ? "☀️" : "🌙";
  try { localStorage.setItem(DARK_MODE_KEY, enabled ? "1" : "0"); } catch (e) {}
}

function initPhase1Extras() {
  // 1. Modo Oscuro
  try {
    const saved = localStorage.getItem(DARK_MODE_KEY);
    if (saved === "1") applyDarkMode(true);
  } catch (e) {}

  const darkBtn = document.getElementById("btnToggleDark");
  if (darkBtn) {
    darkBtn.addEventListener("click", () => {
      applyDarkMode(!document.body.classList.contains("dark-mode"));
    });
  }

  // 2. Respaldo Personal (Exportar / Importar)
  const openBackupBtn = document.getElementById("btnOpenBackup");
  if (openBackupBtn) {
    openBackupBtn.addEventListener("click", () => openModal("modalUserBackup"));
  }

  const exportBackupBtn = document.getElementById("btnExportUserBackup");
  if (exportBackupBtn) {
    exportBackupBtn.addEventListener("click", () => {
      const payload = {
        app: "mallas-ucr-backup",
        version: 1,
        exportedAt: new Date().toISOString(),
        passedMap,
        historyMap,
        plannerMap,
        favEnfasisMap,
        favPlans
      };
      const dateTag = new Date().toISOString().slice(0, 10);
      downloadFile(`respaldo_mallas_ucr_${dateTag}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
      showToast("¡Respaldo descargado con éxito!");
    });
  }

  const importBackupInput = document.getElementById("importUserBackupInput");
  if (importBackupInput) {
    importBackupInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || data.app !== "mallas-ucr-backup") {
            showToast("Este archivo no es un respaldo válido de Mallas UCR.");
            return;
          }
          askConfirm(
            "Cargar respaldo personal",
            "Esto reemplazará tus cursos aprobados, historial y horarios guardados en este dispositivo por los del archivo. ¿Deseas continuar?",
            () => {
              passedMap = data.passedMap || {};
              historyMap = data.historyMap || {};
              plannerMap = data.plannerMap || {};
              saveProgress();
              saveHistory();
              savePlanner();
              favEnfasisMap = data.favEnfasisMap || {};
              saveFavEnfasis();
              favPlans = Array.isArray(data.favPlans) ? data.favPlans : [];
              saveFavPlans();
              closeModal("modalUserBackup");
              if (currentView === "home") renderHomeView();
              else renderActivePlan();
              showToast("¡Respaldo restaurado correctamente!");
            }
          );
        } catch (err) {
          showToast("No se pudo leer el archivo de respaldo.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
  }
}

/* =========================================================================
   FASE 2: RUTA CRÍTICA, SIMULADOR DE TRASLADO Y EXPORTACIÓN PNG / .ICS
   ========================================================================= */
let lastCriticalPathCodes = [];

function normalizeSimKey(code) {
  const clean = (code || "").toUpperCase().replace(/[\s-]+/g, "").trim();
  if (clean === "EG1" || clean === "EGI") return "EGI";
  if (clean === "EG2" || clean === "EGII") return "EGII";
  if (clean === "SR1" || clean === "SRI") return "SRI";
  if (clean === "SR2" || clean === "SRII") return "SRII";
  if (clean === "RP1" || clean === "RP") return "RP";
  return clean;
}

function getActiveCyclesForAnalysis(plan) {
  const enfSel = document.getElementById("enfasisFilter");
  const selectedEnfId = (plan.emphases && plan.emphases.length > 0 && enfSel) ? (enfSel.value || "all") : "all";
  const selectedEnfObj = selectedEnfId !== "all"
    ? (plan.emphases || []).find(e => e.id === selectedEnfId)
    : null;
  return {
    cycles: [...(plan.cycles || []), ...(selectedEnfObj ? (selectedEnfObj.cycles || []) : [])],
    selectedEnfObj,
    hasMultipleEmphasesUnselected: (plan.emphases && plan.emphases.length > 0 && !selectedEnfObj)
  };
}

/* ----- 1. RUTA CRÍTICA Y PROYECCIÓN DE GRADUACIÓN ----- */
function openCriticalPathModal() {
  const plan = getActivePlan();
  if (!plan) return;

  const statusSets = getCourseStatusSets(plan.id);
  const { cycles, selectedEnfObj, hasMultipleEmphasesUnselected } = getActiveCyclesForAnalysis(plan);

  // Recolectar cursos pendientes (a nivel de píldora para empatar con req[])
  const pendingMap = new Map();
  const allPendingList = [];
  let pendingCredits = 0;

  cycles.forEach(cyc => {
    (cyc.courses || []).forEach(c => {
      const splitInfo = parseSplitCourse(c);
      const isPassed = splitInfo
        ? (statusSets.passed.has(splitInfo.mainCode) && statusSets.passed.has(splitInfo.labCode))
        : statusSets.passed.has(c.code);

      if (!isPassed && c.code && !pendingMap.has(c.code)) {
        let remCred = Number(c.cred) || 0;
        if (splitInfo) {
          remCred = (statusSets.passed.has(splitInfo.mainCode) ? 0 : splitInfo.mainCred) +
                    (statusSets.passed.has(splitInfo.labCode) ? 0 : splitInfo.labCred);
        }
        pendingCredits += remCred;
        const node = {
          code: c.code,
          name: c.name,
          cred: remCred,
          cycleRoman: cyc.roman,
          req: (c.req || []).slice()
        };
        pendingMap.set(c.code, node);
        allPendingList.push(node);
      }
    });
  });

  const contentEl = document.getElementById("criticalPathContent");
  const hlBtn = document.getElementById("btnHighlightCriticalOnGrid");

  if (allPendingList.length === 0) {
    lastCriticalPathCodes = [];
    hlBtn.classList.add("hidden");
    contentEl.innerHTML = `
      <div class="p-6 text-center bg-emerald-50 border border-emerald-200 rounded-2xl">
        <div class="text-base font-extrabold text-emerald-800 mb-1">🎉 ¡Felicidades! No tienes cursos pendientes</div>
        <p class="text-xs text-emerald-700">Todos los cursos de ${selectedEnfObj ? selectedEnfObj.title : "esta vista"} ya figuran como aprobados.</p>
      </div>
    `;
    openModal("modalCriticalPath");
    return;
  }

  // Calcular el camino más largo (DAG) hacia atrás en requisitos pendientes
  const memo = new Map();
  const visiting = new Set();

  function computeChain(code) {
    if (memo.has(code)) return memo.get(code);
    if (visiting.has(code)) return [code]; // Evita ciclos infinitos si hay un error en el JSON
    visiting.add(code);
    const node = pendingMap.get(code);
    let bestPrev = [];
    if (node) {
      for (const r of node.req) {
        if (pendingMap.has(r)) {
          const cand = computeChain(r);
          if (cand.length > bestPrev.length) bestPrev = cand;
        }
      }
    }
    visiting.delete(code);
    const res = [...bestPrev, code];
    memo.set(code, res);
    return res;
  }

  let longestChain = [];
  allPendingList.forEach(n => {
    const chain = computeChain(n.code);
    if (chain.length > longestChain.length) longestChain = chain;
  });

  // Calcular impacto (cuántos cursos pendientes desbloquea directa o indirectamente cada curso)
  const directUnlock = new Map();
  allPendingList.forEach(n => directUnlock.set(n.code, []));
  allPendingList.forEach(n => {
    n.req.forEach(r => {
      if (directUnlock.has(r)) directUnlock.get(r).push(n.code);
    });
  });

  function countDownstream(startCode) {
    const seen = new Set();
    const stack = [...(directUnlock.get(startCode) || [])];
    while (stack.length) {
      const cur = stack.pop();
      if (seen.has(cur)) continue;
      seen.add(cur);
      (directUnlock.get(cur) || []).forEach(nxt => stack.push(nxt));
    }
    return seen.size;
  }

  const bottlenecks = allPendingList
    .map(n => ({ ...n, unlocksTotal: countDownstream(n.code) }))
    .filter(n => n.unlocksTotal > 0)
    .sort((a, b) => b.unlocksTotal - a.unlocksTotal)
    .slice(0, 5);

  const minSemestersByChain = longestChain.length;
  const semAt15 = Math.ceil(pendingCredits / 15);
  const semAt18 = Math.ceil(pendingCredits / 18);
  const realisticSem = Math.max(minSemestersByChain, semAt18);

  lastCriticalPathCodes = longestChain;
  hlBtn.classList.remove("hidden");

  const warnHTML = hasMultipleEmphasesUnselected
    ? `<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
         <strong>Nota:</strong> Estás viendo solo el bloque común. Si tu carrera tiene énfasis o licenciatura aparte, selecciona tu énfasis arriba para incluirlos en el cálculo.
       </div>`
    : "";

  contentEl.innerHTML = `
    ${warnHTML}
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <div class="bg-rose-50 border border-rose-200 rounded-xl p-3">
        <div class="text-rose-800 font-semibold">Mínimo por requisitos</div>
        <div class="text-2xl font-extrabold text-rose-900 mt-0.5">${minSemestersByChain} ${minSemestersByChain === 1 ? "semestre" : "semestres"}</div>
        <div class="text-[10px] text-rose-700">Largo de la cadena más larga</div>
      </div>
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
        <div class="text-slate-600 font-semibold">Créditos pendientes</div>
        <div class="text-2xl font-extrabold text-slate-900 mt-0.5">${pendingCredits} cr.</div>
        <div class="text-[10px] text-slate-500">${allPendingList.length} cursos por aprobar</div>
      </div>
      <div class="col-span-2 sm:col-span-1 bg-indigo-50 border border-indigo-200 rounded-xl p-3">
        <div class="text-indigo-800 font-semibold">Proyección estimada</div>
        <div class="text-2xl font-extrabold text-indigo-900 mt-0.5">${realisticSem}–${Math.max(minSemestersByChain, semAt15)} sem.</div>
        <div class="text-[10px] text-indigo-700">Llevando 15 a 18 créd./ciclo</div>
      </div>
    </div>

    <div class="bg-white border border-slate-200 rounded-xl p-4">
      <h4 class="font-extrabold text-slate-900 mb-2">⛓️ Tu cadena crítica (no atrases estos cursos):</h4>
      <p class="text-[11px] text-slate-500 mb-3">Si pierdes o pospones cualquiera de estos cursos, tu graduación se atrasa automáticamente un semestre:</p>
      <div class="flex flex-wrap items-center gap-1.5">
        ${longestChain.map((code, i) => {
          const item = pendingMap.get(code);
          return `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-300 text-rose-900 font-bold">
              <span class="text-[10px] text-rose-600">${i + 1}.</span> ${item.code}
              <span class="font-normal text-rose-800">· ${item.name}</span>
            </span>
            ${i < longestChain.length - 1 ? `<span class="text-slate-400 font-bold">→</span>` : ""}
          `;
        }).join("")}
      </div>
    </div>

    ${bottlenecks.length > 0 ? `
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
        <h4 class="font-extrabold text-slate-900 mb-2">🚦 Cursos cuello de botella (los que más materias destraban):</h4>
        <div class="space-y-1.5">
          ${bottlenecks.map(b => `
            <div class="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5">
              <div class="min-w-0 truncate">
                <span class="font-mono font-extrabold text-slate-900">${b.code}</span>
                <span class="text-slate-700 ml-1">${b.name}</span>
                <span class="text-[10px] text-slate-400 ml-1">(Ciclo ${b.cycleRoman})</span>
              </div>
              <span class="shrink-0 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px]">
                Destraba ${b.unlocksTotal} ${b.unlocksTotal === 1 ? "curso" : "cursos"}
              </span>
            </div>
          `).join("")}
        </div>
      </div>
    ` : ""}
  `;

  openModal("modalCriticalPath");
}

function highlightCriticalPathOnGrid() {
  if (!lastCriticalPathCodes.length) return;
  closeModal("modalCriticalPath");
  if (clickMode === "history" || clickMode === "planner") {
    document.getElementById("modeDepsBtn").click();
  }
  clearHighlights();
  const critSet = new Set(lastCriticalPathCodes);
  document.querySelectorAll(".course-pill").forEach(p => {
    if (critSet.has(p.dataset.code)) p.classList.add("is-critical-path");
    else p.classList.add("is-dimmed");
  });
  const banner = document.getElementById("selectionBanner");
  document.getElementById("selectionInfo").innerHTML = `
    <strong class="text-rose-300">📊 Ruta Crítica resaltada (${lastCriticalPathCodes.length} semestres mínimo):</strong>
    <span class="ml-1">${lastCriticalPathCodes.join(" → ")}</span>
  `;
  banner.classList.remove("hidden");
}

/* ----- 2. SIMULADOR DE TRASLADO DE PLAN (TRANSICIÓN) ----- */
function openTransitionSimulator(oldPlan, newPlan) {
  const oldStatus = getCourseStatusSets(oldPlan.id);
  const oldPassedNorm = new Set();
  oldStatus.passed.forEach(c => oldPassedNorm.add(normalizeSimKey(c)));

  // Recolectar equivalencias declaradas desde el plan viejo (ej. "Conv→ GM-0103 y GM-0201")
  const oldDeclaredTargets = new Map(); // newNormCode -> oldCode
  const scanOldCycles = (cycs) => {
    (cycs || []).forEach(cyc => (cyc.courses || []).forEach(c => {
      const sp = parseSplitCourse(c);
      const isPassed = sp
        ? (oldStatus.passed.has(sp.mainCode) && oldStatus.passed.has(sp.labCode))
        : oldStatus.passed.has(c.code);
      if (!isPassed || !c.equiv) return;
      const m = c.equiv.match(/Conv(?:→|->|:)\s*([^·]+)/i);
      if (!m) return;
      // Si indica (+OTRO), verificar también el otro curso
      const plusMatch = c.equiv.match(/\(\+([A-Z]{1,4}-?\d{3,4})\)/i);
      if (plusMatch && !oldPassedNorm.has(normalizeSimKey(plusMatch[1]))) return;
      const targets = m[1].match(/[A-Z]{1,4}-?\d{3,4}/gi) || [];
      targets.forEach(t => oldDeclaredTargets.set(normalizeSimKey(t), c.code));
    }));
  };
  scanOldCycles(oldPlan.cycles);
  (oldPlan.emphases || []).forEach(e => scanOldCycles(e.cycles));

  // Evaluar cada curso del plan nuevo
  const recognized = [];
  const pendingNew = [];
  const newPassedCodesToSave = [];
  let recognizedCreds = 0;
  let totalNewCreds = 0;

  const checkConvString = (equivStr) => {
    if (!equivStr || /no convalidable/i.test(equivStr)) return null;
    const m = equivStr.match(/Conv:\s*([^·(]+)/i);
    if (!m) return null;
    const alternatives = m[1].split(/\s+o\s+/i);
    for (const alt of alternatives) {
      const reqTokens = alt.split(/\s*(?:\+|y)\s*/i).map(s => s.trim()).filter(Boolean);
      if (reqTokens.length === 0) continue;
      let lastPrefix = "";
      const normTokens = reqTokens.map(tok => {
        const pMatch = tok.match(/^([A-Z]{1,4}-?)\d/i);
        if (pMatch) {
          lastPrefix = pMatch[1];
          return normalizeSimKey(tok);
        }
        return normalizeSimKey(lastPrefix + tok);
      });
      if (normTokens.every(k => oldPassedNorm.has(k))) {
        return reqTokens.join(" + ");
      }
    }
    return null;
  };

  const evaluateNewCourse = (c, cycRoman) => {
    const sp = parseSplitCourse(c);
    const cred = Number(c.cred) || 0;
    totalNewCreds += cred;

    const normCode = normalizeSimKey(c.code);
    let matchReason = null;

    if (sp) {
      const mainOk = oldPassedNorm.has(normalizeSimKey(sp.mainCode));
      const labOk = oldPassedNorm.has(normalizeSimKey(sp.labCode));
      if (mainOk && labOk) {
        matchReason = `Misma sigla (${sp.mainCode} + ${sp.labCode})`;
      } else {
        const convMatch = checkConvString(c.equiv);
        if (convMatch) matchReason = `Convalidación (${convMatch})`;
      }
      if (matchReason) {
        recognized.push({ code: `${sp.mainCode}+${sp.labCode}`, name: sp.mainName, cred, reason: matchReason, cycRoman });
        newPassedCodesToSave.push(sp.mainCode, sp.labCode);
        recognizedCreds += cred;
      } else {
        pendingNew.push({ code: c.code, name: c.name, cred, cycRoman });
      }
      return;
    }

    if (oldPassedNorm.has(normCode)) {
      matchReason = `Misma sigla (${c.code})`;
    } else {
      const convMatch = checkConvString(c.equiv);
      if (convMatch) {
        matchReason = `Convalidación (${convMatch})`;
      } else if (oldDeclaredTargets.has(normCode)) {
        matchReason = `Equivalencia (${oldDeclaredTargets.get(normCode)})`;
      }
    }

    if (matchReason) {
      recognized.push({ code: c.code, name: c.name, cred, reason: matchReason, cycRoman });
      newPassedCodesToSave.push(c.code);
      recognizedCreds += cred;
    } else {
      pendingNew.push({ code: c.code, name: c.name, cred, cycRoman });
    }
  };

  (newPlan.cycles || []).forEach(cyc => (cyc.courses || []).forEach(c => evaluateNewCourse(c, cyc.roman)));

  const pctNew = totalNewCreds > 0 ? Math.round((recognizedCreds / totalNewCreds) * 100) : 0;
  const missingCreds = Math.max(0, totalNewCreds - recognizedCreds);

  document.getElementById("transitionSimSubtitle").textContent =
    `Comparando tu avance en "${oldPlan.version}" hacia "${newPlan.title} (${newPlan.version})"`;

  const contentEl = document.getElementById("transitionSimContent");
  const applyBtn = document.getElementById("btnApplyTransitionSim");

  if (oldStatus.passed.size === 0) {
    applyBtn.classList.add("hidden");
    contentEl.innerHTML = `
      <div class="p-5 bg-amber-50 border border-amber-200 rounded-xl text-amber-950">
        <strong>Primero marca tus materias aprobadas:</strong> Aún no tienes cursos marcados en <em>${oldPlan.version}</em>. Entra al modo <strong>Aprobados</strong>, marca los cursos que ya ganaste y vuelve a abrir este simulador.
      </div>
    `;
    openModal("modalTransitionSim");
    return;
  }

  applyBtn.classList.remove("hidden");
  applyBtn.onclick = () => {
    passedMap[newPlan.id] = Array.from(new Set(newPassedCodesToSave));
    saveProgress();
    closeModal("modalTransitionSim");
    openPlanView(newPlan.id);
    document.getElementById("modeProgressBtn").click();
    showToast(`Simulación aplicada: ${recognized.length} cursos (${recognizedCreds} cr.) marcados en ${newPlan.version}.`);
  };

  contentEl.innerHTML = `
    <div class="grid grid-cols-3 gap-3">
      <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
        <div class="text-emerald-800 font-semibold">Créditos reconocidos</div>
        <div class="text-xl font-extrabold text-emerald-900 mt-0.5">${recognizedCreds} / ${totalNewCreds}</div>
        <div class="text-[10px] text-emerald-700">${pctNew}% del plan nuevo</div>
      </div>
      <div class="bg-blue-50 border border-blue-200 rounded-xl p-3">
        <div class="text-blue-800 font-semibold">Cursos convalidados</div>
        <div class="text-xl font-extrabold text-blue-900 mt-0.5">${recognized.length}</div>
        <div class="text-[10px] text-blue-700">De ${oldStatus.passed.size} aprobados</div>
      </div>
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-3">
        <div class="text-slate-600 font-semibold">Te faltarían</div>
        <div class="text-xl font-extrabold text-slate-900 mt-0.5">${missingCreds} cr.</div>
        <div class="text-[10px] text-slate-500">${pendingNew.length} cursos pendientes</div>
      </div>
    </div>

    <div class="bg-emerald-50/40 border border-emerald-200 rounded-xl p-3.5">
      <h4 class="font-extrabold text-emerald-900 mb-2">✓ Cursos que se te reconocerían (${recognized.length}):</h4>
      <div class="max-h-48 overflow-y-auto space-y-1 pr-1">
        ${recognized.length === 0
          ? `<p class="text-slate-500">No se detectaron equivalencias automáticas con los cursos marcados.</p>`
          : recognized.map(r => `
            <div class="flex items-center justify-between gap-2 bg-white border border-emerald-100 rounded-lg px-2.5 py-1.5">
              <div class="min-w-0 truncate">
                <span class="font-mono font-bold text-slate-900">${r.code}</span>
                <span class="text-slate-700 ml-1">${r.name}</span>
              </div>
              <span class="shrink-0 text-[10px] font-semibold text-emerald-700">${r.reason}</span>
            </div>
          `).join("")}
      </div>
    </div>

    <details class="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
      <summary class="font-extrabold text-slate-800 cursor-pointer select-none">
        Ver cursos que te faltarían en el plan nuevo (${pendingNew.length}) ▾
      </summary>
      <div class="max-h-44 overflow-y-auto space-y-1 mt-2.5 pr-1">
        ${pendingNew.map(p => `
          <div class="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-1">
            <span class="truncate"><strong class="font-mono">${p.code}</strong> ${p.name}</span>
            <span class="shrink-0 text-[10px] text-slate-500">Ciclo ${p.cycRoman} · ${p.cred} cr.</span>
          </div>
        `).join("")}
      </div>
    </details>

    <p class="text-[11px] text-slate-500">
      * Esta simulación es orientativa según las tablas de convalidación oficiales. Confirma siempre el estudio de expediente con la Dirección de tu escuela antes de solicitar traslado.
    </p>
  `;

  openModal("modalTransitionSim");
}

/* ----- 3A. EXPORTAR HORARIO SEMANAL COMO IMAGEN PNG (CANVAS NATIVO) ----- */
function exportSchedulePNG() {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const activeItems = (state.selectedCourses || [])
    .map((sc, idx) => ({ sc, grp: (sc.groups || []).find(g => g.id === sc.activeGroupId), idx }))
    .filter(x => x.grp && (x.grp.slots || []).length > 0);

  if (activeItems.length === 0) {
    showToast("Selecciona al menos un grupo con horario antes de descargar la imagen.");
    return;
  }

  const palette = [
    { bg: "#dbeafe", border: "#3b82f6", text: "#1e3a8a" },
    { bg: "#d1fae5", border: "#10b981", text: "#064e3b" },
    { bg: "#ede9fe", border: "#8b5cf6", text: "#4c1d95" },
    { bg: "#fef3c7", border: "#f59e0b", text: "#78350f" },
    { bg: "#ffe4e6", border: "#f43f5e", text: "#881337" },
    { bg: "#cffafe", border: "#06b6d4", text: "#164e63" },
    { bg: "#fae8ff", border: "#d946ef", text: "#701a75" },
    { bg: "#ecfccb", border: "#84cc16", text: "#365314" }
  ];

  let minH = 7, maxH = 20;
  activeItems.forEach(({ grp }) => grp.slots.forEach(s => {
    if (Number(s.start) < minH) minH = Number(s.start);
    if (Number(s.end) > maxH) maxH = Number(s.end);
  }));
  maxH = Math.min(22, Math.max(maxH, minH + 6));

  const hoursCount = maxH - minH;
  const W = 1500;
  const padX = 44;
  const headerH = 115;
  const dayHeaderH = 44;
  const rowH = 66;
  const footerH = 46;
  const H = headerH + dayHeaderH + hoursCount * rowH + footerH;
  const timeColW = 92;
  const dayColW = (W - padX * 2 - timeColW) / PLANNER_DAYS.length;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Fondo blanco
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Encabezado
  const totalCred = activeItems.reduce((a, x) => a + (Number(x.sc.cred) || 0), 0);
  ctx.fillStyle = "#0f172a";
  ctx.font = "800 26px Inter, system-ui, sans-serif";
  ctx.fillText("Mi Horario Semanal", padX, 48);

  ctx.fillStyle = "#475569";
  ctx.font = "600 15px Inter, system-ui, sans-serif";
  ctx.fillText(`${plan.title}  ·  ${activeItems.length} cursos (${totalCred} créditos)`, padX, 78);

  // Encabezados de días
  const tableTop = headerH;
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(padX, tableTop, W - padX * 2, dayHeaderH);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 15px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Hora", padX + timeColW / 2, tableTop + 28);
  PLANNER_DAYS.forEach((d, i) => {
    ctx.fillText(d.label, padX + timeColW + dayColW * (i + 0.5), tableTop + 28);
  });

  // Cuadrícula de horas
  for (let i = 0; i <= hoursCount; i++) {
    const y = tableTop + dayHeaderH + i * rowH;
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(W - padX, y);
    ctx.stroke();

    if (i < hoursCount) {
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(padX, y + 1, timeColW - 1, rowH - 2);
      ctx.fillStyle = "#475569";
      ctx.font = "700 13px monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${String(minH + i).padStart(2, "0")}:00`, padX + timeColW / 2, y + 24);
    }
  }

  // Líneas verticales
  for (let i = 0; i <= PLANNER_DAYS.length; i++) {
    const x = padX + timeColW + i * dayColW;
    ctx.strokeStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(x, tableTop + dayHeaderH);
    ctx.lineTo(x, tableTop + dayHeaderH + hoursCount * rowH);
    ctx.stroke();
  }

  // Bloques de cursos
  const dayIndexMap = { L: 0, K: 1, M: 2, J: 3, V: 4, S: 5 };
  const drawRoundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  activeItems.forEach(({ sc, grp, idx }) => {
    const pal = palette[idx % palette.length];
    grp.slots.forEach(slot => {
      const st = Math.max(minH, Number(slot.start));
      const en = Math.min(maxH, Number(slot.end));
      if (en <= st) return;
      const roomLabel = (slot.room || grp.prof || "").trim();
      (slot.days || []).forEach(day => {
        const dIdx = dayIndexMap[day];
        if (dIdx === undefined) return;
        const x = padX + timeColW + dIdx * dayColW + 5;
        const y = tableTop + dayHeaderH + (st - minH) * rowH + 4;
        const bw = dayColW - 10;
        const bh = (en - st) * rowH - 8;

        drawRoundRect(x, y, bw, bh, 10);
        ctx.fillStyle = pal.bg;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = pal.border;
        ctx.stroke();

        ctx.fillStyle = pal.text;
        ctx.textAlign = "left";
        ctx.font = "800 14px Inter, system-ui, sans-serif";
        ctx.fillText(`${sc.code} · G${grp.number}`, x + 10, y + 20, bw - 20);

        ctx.font = "600 12px Inter, system-ui, sans-serif";
        ctx.fillText(sc.name, x + 10, y + 37, bw - 20);

        const timeLabel = `${String(st).padStart(2, "0")}:00 - ${String(en).padStart(2, "0")}:00`;

        if (bh >= 52) {
          ctx.font = "700 11px Inter, system-ui, sans-serif";
          ctx.fillText(roomLabel ? `📍 ${roomLabel}` : timeLabel, x + 10, y + 54, bw - 20);
        }
        if (bh >= 74 && roomLabel) {
          ctx.font = "500 10.5px Inter, system-ui, sans-serif";
          const extraLine = `${timeLabel}${slot.room && grp.prof ? " · " + grp.prof : ""}`;
          ctx.fillText(extraLine, x + 10, y + 71, bw - 20);
        }
      });
    });
  });

  // Marca de agua discreta
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 12px Inter, system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("Generado con Mallas Curriculares Interactivas · Troms", W - padX, H - 16);

  const link = document.createElement("a");
  link.download = `horario_${slugify(plan.title)}.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast("¡Horario descargado como imagen PNG!");
}

/* ----- 3B. EXPORTAR HORARIO A CALENDARIO (.ics) ----- */
function exportScheduleICS() {
  const plan = getActivePlan();
  const state = getPlannerState(plan.id);
  const activeItems = (state.selectedCourses || [])
    .map(sc => ({ sc, grp: (sc.groups || []).find(g => g.id === sc.activeGroupId) }))
    .filter(x => x.grp && (x.grp.slots || []).length > 0);

  if (activeItems.length === 0) {
    showToast("Selecciona al menos un grupo con horario antes de exportar el calendario.");
    return;
  }

  const dayToJs = { L: 1, K: 2, M: 3, J: 4, V: 5, S: 6 };
  const dayToIcs = { L: "MO", K: "TU", M: "WE", J: "TH", V: "FR", S: "SA" };
  const pad2 = n => String(n).padStart(2, "0");
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad2(now.getUTCMonth() + 1)}${pad2(now.getUTCDate())}T${pad2(now.getUTCHours())}${pad2(now.getUTCMinutes())}00Z`;

  const getNextDateForWeekday = (targetJsDay) => {
    const d = new Date();
    const diff = (targetJsDay - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
  };

  const esc = s => (s || "").replace(/[\\,;]/g, "\\$&").replace(/\r?\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mallas Curriculares UCR//Troms//ES",
    "CALSCALE:GREGORIAN"
  ];

  let evIdx = 0;
  activeItems.forEach(({ sc, grp }) => {
    grp.slots.forEach(slot => {
      const stH = pad2(Number(slot.start) || 7);
      const enH = pad2(Number(slot.end) || 9);
      (slot.days || []).forEach(day => {
      const loc = (slot.room || grp.prof || "").trim();
      (slot.days || []).forEach(day => {
        if (!dayToJs[day]) return;
        const dateStr = getNextDateForWeekday(dayToJs[day]);
        evIdx++;
        lines.push(
          "BEGIN:VEVENT",
          `UID:mallas-ucr-${Date.now()}-${evIdx}@troms`,
          `DTSTAMP:${stamp}`,
          `SUMMARY:${esc(sc.code + " - " + sc.name + " (G" + grp.number + ")")}`,
          `LOCATION:${esc(loc)}`,
          `DESCRIPTION:${esc("Carrera: " + plan.title + (slot.room ? " | Aula: " + slot.room : "") + (grp.prof ? " | Prof.: " + grp.prof : ""))}`,
          `DTSTART:${dateStr}T${stH}0000`,
          `DTEND:${dateStr}T${enH}0000`,
          `RRULE:FREQ=WEEKLY;COUNT=16;BYDAY=${dayToIcs[day]}`,
          "END:VEVENT"
        );
      });
  });

  lines.push("END:VCALENDAR");
  downloadFile(`horario_${slugify(plan.title)}.ics`, lines.join("\r\n"), "text/calendar;charset=utf-8");
  showToast("¡Calendario .ics descargado! Ábrelo para importarlo en Google o Apple Calendar.");
}

function initPhase2Extras() {
  const critBtn = document.getElementById("btnOpenCriticalPath");
  if (critBtn) critBtn.addEventListener("click", openCriticalPathModal);

  const hlCritBtn = document.getElementById("btnHighlightCriticalOnGrid");
  if (hlCritBtn) hlCritBtn.addEventListener("click", highlightCriticalPathOnGrid);
}
  
// Inicialización al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  detectInitialAdminMode();
  initEvents();
  initPhase1Extras();
  initPhase2Extras();

  // Si el enlace trae ?plan=id-del-plan, abrir esa carrera directo; si no, mostrar el menú de inicio
  let requestedPlan = null;
  try {
    requestedPlan = new URLSearchParams(window.location.search).get("plan");
  } catch (e) {}

  if (requestedPlan && plans.some(p => p.id === requestedPlan)) {
    openPlanView(requestedPlan, false);
  } else {
    showHomeView(false);
  }

  window.addEventListener("popstate", () => {
    const reqPlan = new URLSearchParams(window.location.search).get("plan");
    if (reqPlan && plans.some(p => p.id === reqPlan)) {
      openPlanView(reqPlan, false);
    } else {
      showHomeView(false);
    }
  });


  loadRemoteCatalog();
});
