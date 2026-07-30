export type StoreProduct = {
  id: string
  name: string
  shortName: string
  description: string
  price: number
  category: string
  decisionLabel: string
  documentCount: string
  formats: string
  contents: string[]
  idealFor: string
  outcome: string
  documentGroups: { title: string; items: string[] }[]
  coverImage: string
  previewImages: { src: string; alt: string }[]
  storagePath: string
}

const cdn = "https://cdn.shopify.com/s/files/1/0717/3839/2618/files"

export const storeProducts: StoreProduct[] = [
  {
    id: "toolkit-ley-21719",
    name: "Toolkit Ley 21.719 — Protección de Datos Personales",
    shortName: "Ley 21.719",
    description:
      "Implementa la Ley 21.719 con una base documental que cubre derechos ARCO, consentimiento, brechas, evaluaciones de impacto y transferencias internacionales.",
    price: 100000,
    category: "Protección de datos",
    decisionLabel: "Preparar la nueva ley de datos personales",
    documentCount: "47 archivos",
    formats: "38 Word + 7 Excel + 2 anexos",
    contents: ["47 archivos organizados", "38 Word + 7 Excel", "1 PDF + 1 presentación", "90 días de soporte"],
    idealFor: "Empresas que tratan datos de clientes, trabajadores o proveedores y necesitan preparar su programa de cumplimiento antes de la entrada en vigencia de la ley.",
    outcome: "Un sistema documental para asignar responsabilidades, atender derechos de titulares, gestionar brechas y demostrar las medidas implementadas.",
    documentGroups: [
      { title: "Gobierno y cumplimiento", items: ["Manual del sistema de gestión de privacidad", "Roles y responsabilidades", "Inventario de tratamientos", "Mapa de obligaciones"] },
      { title: "Titulares y encargados", items: ["Procedimiento de derechos ARCO", "Formulario de solicitud", "Acuerdo de tratamiento con encargados", "Cláusulas de consentimiento"] },
      { title: "Riesgos y brechas", items: ["Metodología de evaluación de impacto", "Template de informe EIP", "Procedimiento de gestión de brechas", "Notificación de brecha a la Agencia"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_42_46_AM.png?v=1777985142`,
    previewImages: [
      { src: `${cdn}/PDC-POL-001_Politica_Proteccion_Datos_Personales_p3-3.png?v=1778032658`, alt: "Vista previa de la Política de Protección de Datos Personales" },
      { src: `${cdn}/PDC-FOR-003_Formulario_Solicitud_Derechos_Titular_p3-3.png?v=1778032657`, alt: "Vista previa del formulario de derechos del titular" },
      { src: `${cdn}/PDC-FOR-010_Template_Informe_EIP_p3-03.png?v=1778032657`, alt: "Vista previa del template de evaluación de impacto" },
    ],
    storagePath: "toolkits/toolkit-ley-21719.zip",
  },
  {
    id: "toolkit-emisoras-cmf",
    name: "Toolkit Emisoras de Tarjetas — Circular N°1 CMF",
    shortName: "Emisoras CMF",
    description:
      "Implementa la Circular N°1 CMF para emisoras con documentación de KYC, crédito, fraude, LAFT, protección al tarjetahabiente y reportería regulatoria.",
    price: 100000,
    category: "Regulación financiera",
    decisionLabel: "Ordenar el cumplimiento de una emisora de tarjetas",
    documentCount: "100 archivos",
    formats: "51 Word + 23 Excel + anexos",
    contents: ["100 archivos organizados", "51 Word + 23 Excel", "7 CSV + 9 PDF + 10 vistas previas", "90 días de soporte"],
    idealFor: "Emisoras de tarjetas que necesitan traducir la Circular N°1 CMF en gobierno, políticas, procedimientos, controles y reportes concretos.",
    outcome: "Una base documental amplia para operar y evidenciar procesos de crédito, fraude, LAFT, clientes, riesgos y reportería ante la CMF.",
    documentGroups: [
      { title: "Gobierno y riesgos", items: ["Gobierno corporativo", "Organización y responsabilidades", "Gestión integral de riesgos", "Matriz de cumplimiento"] },
      { title: "Clientes y operaciones", items: ["KYC y prevención LAFT", "Evaluación crediticia", "Protección al tarjetahabiente", "Operaciones no reconocidas"] },
      { title: "Reportería CMF", items: ["Plantillas C76, C80 y C81", "Plantillas I12, I94 e I99", "Plantilla P74", "Controles y evidencias de envío"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_43_22_AM.png?v=1777985143`,
    previewImages: [
      { src: `${cdn}/c1-emisora_GOB-COM-001_p3_v2.png?v=1778034352`, alt: "Vista previa de gobierno y comités para emisoras" },
      { src: `${cdn}/c1-emisora_MAN-AML-001_Manual_Prevencion_LA_FT_FP_C1E_p4.png?v=1778034352`, alt: "Vista previa del manual de prevención LAFT" },
      { src: `${cdn}/c1-emisora_PRO-CRD-001_Evaluacion_Crediticia_C1E_p4.png?v=1778034352`, alt: "Vista previa del procedimiento de evaluación crediticia" },
    ],
    storagePath: "toolkits/toolkit-emisoras-cmf.zip",
  },
  {
    id: "toolkit-operadoras-cmf",
    name: "Toolkit Operadoras de Tarjetas — Circular N°1 CMF",
    shortName: "Operadoras CMF",
    description:
      "Establece una base inicial para la Circular N°1 CMF en operadoras, con gobierno, gestión de riesgos, seguridad de la información, continuidad e incidentes.",
    price: 100000,
    category: "Regulación financiera",
    decisionLabel: "Ordenar el cumplimiento de una operadora de tarjetas",
    documentCount: "17 archivos",
    formats: "7 Word + 10 vistas previas",
    contents: ["17 archivos organizados", "7 documentos Word editables", "10 vistas previas PNG", "90 días de soporte"],
    idealFor: "Operadoras de tarjetas que necesitan una base documental inicial para ordenar responsabilidades, riesgos, seguridad, continuidad e incidentes.",
    outcome: "Siete documentos editables para establecer gobierno, riesgos, continuidad y seguridad, acompañados por diez vistas previas de referencia.",
    documentGroups: [
      { title: "Gobierno", items: ["Índice documental", "Mapa documental del toolkit", "Política de gobierno del operador"] },
      { title: "Seguridad y riesgos", items: ["Política de seguridad de la información", "Política de gestión de riesgos", "Política de gestión de incidentes", "Política de continuidad del negocio"] },
      { title: "Material de referencia", items: ["10 vistas previas PNG de documentos de gobierno, seguridad, continuidad y proveedores"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_43_31_AM.png?v=1777985143`,
    previewImages: [
      { src: `${cdn}/c1-operadora_content_GOB-CSI-001_Estatuto_Comite_Seguridad_Informacion_RAN20-10-04.png?v=1778034387`, alt: "Vista previa del estatuto del comité de seguridad" },
      { src: `${cdn}/c1-operadora_content_GOB-MAP-001_Mapa_Documental_Toolkit_RAN20-10-3.png?v=1778034387`, alt: "Vista previa del mapa documental para operadoras" },
      { src: `${cdn}/c1-operadora_content_POC-GP-002_Due_Diligence_Proveedores-3.png?v=1778034388`, alt: "Vista previa de due diligence de proveedores" },
    ],
    storagePath: "toolkits/toolkit-operadoras-cmf.zip",
  },
  {
    id: "toolkit-ran-20-10",
    name: "Toolkit RAN 20-10 — Gestión de Ciberseguridad",
    shortName: "RAN 20-10",
    description:
      "Implementa la RAN 20-10 con políticas, gestión de riesgos, incidentes, accesos, continuidad, Declaración de Aplicabilidad y matriz de cumplimiento.",
    price: 100000,
    category: "Ciberseguridad",
    decisionLabel: "Estructurar la gestión de ciberseguridad",
    documentCount: "63 archivos",
    formats: "43 Word + 19 Excel + 1 presentación",
    contents: ["63 archivos organizados", "43 Word + 19 Excel", "1 presentación ejecutiva", "90 días de soporte"],
    idealFor: "Equipos de seguridad, riesgo y tecnología de instituciones financieras que necesitan estructurar y evidenciar su marco de ciberseguridad.",
    outcome: "Un marco documental para gobernar riesgos, accesos, incidentes, continuidad, activos y la mejora continua de la seguridad.",
    documentGroups: [
      { title: "Gobierno de seguridad", items: ["Política de seguridad de la información", "Comité de seguridad", "Código de conducta TIC", "Mapa documental"] },
      { title: "Riesgos y controles", items: ["Metodología de gestión de riesgos", "Procedimiento de riesgos", "Matriz de brechas", "Declaración de Aplicabilidad (SOA)"] },
      { title: "Resiliencia y respuesta", items: ["Política de incidentes", "Comité de crisis", "Política de continuidad", "Registros y evidencias"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_43_16_AM.png?v=1777985142`,
    previewImages: [
      { src: `${cdn}/Preview_01_POL-SIC-001_Politica_Seguridad_Informacion.png?v=1778034318`, alt: "Vista previa de la política de seguridad de la información" },
      { src: `${cdn}/Preview_02_GOB-MAP-001_Mapa_Documental.png?v=1778034318`, alt: "Vista previa del mapa documental de ciberseguridad" },
      { src: `${cdn}/Preview_10_XLSX-GAP-001_Matriz_Brechas.png?v=1778034318`, alt: "Vista previa de la matriz de brechas" },
    ],
    storagePath: "toolkits/toolkit-ran-20-10.zip",
  },
  {
    id: "toolkit-ran-20-9",
    name: "Toolkit RAN 20-9 — Continuidad Operacional",
    shortName: "RAN 20-9",
    description:
      "Implementa la RAN 20-9 con documentación para gobierno de continuidad, BIA, BCP, DRP, pruebas, brechas e indicadores.",
    price: 100000,
    category: "Continuidad",
    decisionLabel: "Preparar la continuidad operacional",
    documentCount: "14 archivos",
    formats: "8 Word + 5 Excel + 1 presentación",
    contents: ["14 archivos organizados", "8 Word + 5 Excel", "1 presentación ejecutiva", "90 días de soporte"],
    idealFor: "Equipos de continuidad, operaciones, riesgo y tecnología que deben preparar y probar la respuesta de la organización ante interrupciones.",
    outcome: "Una base documental para analizar impactos, activar planes de continuidad y recuperación, ejecutar pruebas y seguir brechas e indicadores.",
    documentGroups: [
      { title: "Análisis y gobierno", items: ["Índice documental", "Comité de continuidad", "Mapa documental", "Metodología y matriz BIA"] },
      { title: "Planes operativos", items: ["Política de continuidad", "Plan de activación BCP", "Plan de recuperación DRP", "Checklist de activación"] },
      { title: "Pruebas y seguimiento", items: ["Procedimiento y checklist de pruebas", "Matriz de brechas", "Cuadro de mando de indicadores", "Presentación ejecutiva"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_45_01_AM.png?v=1777985143`,
    previewImages: [
      { src: `${cdn}/RAN20-9_GOB-CCR-001_Estatuto_Comite_Crisis_RAN20-10.png?v=1778034283`, alt: "Vista previa del estatuto del comité de crisis" },
      { src: `${cdn}/RAN20-9_GOB-MAP-001_Mapa_Documental_Toolkit_RAN20-10.png?v=1778034283`, alt: "Vista previa del mapa documental de continuidad" },
      { src: `${cdn}/RAN20-9_POL-BCP-001_Politica_Continuidad_Negocio_RAN20-10.png?v=1778034283`, alt: "Vista previa de la política de continuidad del negocio" },
    ],
    storagePath: "toolkits/toolkit-ran-20-9.zip",
  },
  {
    id: "toolkit-ran-20-8",
    name: "Toolkit RAN 20-8 — Gestión de Incidentes",
    shortName: "RAN 20-8",
    description:
      "Implementa la RAN 20-8 con procedimientos de clasificación, registro, reporte CMF en 30 minutos y comunicación a clientes e industria.",
    price: 100000,
    category: "Incidentes",
    decisionLabel: "Preparar la gestión y reporte de incidentes",
    documentCount: "13 archivos",
    formats: "8 Word + 4 Excel + 1 presentación",
    contents: ["13 archivos organizados", "8 Word + 4 Excel", "1 presentación ejecutiva", "90 días de soporte"],
    idealFor: "Instituciones que necesitan responder de forma coordinada a incidentes operacionales o de seguridad y cumplir los plazos de reporte de la CMF.",
    outcome: "Un flujo documentado para clasificar, escalar, registrar, comunicar y reportar incidentes con responsabilidades claras.",
    documentGroups: [
      { title: "Gobierno y preparación", items: ["Política de gestión de incidentes", "Mapa documental", "Roles y escalamiento", "Checklist de gestión"] },
      { title: "Registro y reporte", items: ["Registro de incidentes", "Clasificación y evaluación", "Plantilla de reporte CMF", "Procedimiento de reporte en 30 minutos"] },
      { title: "Comunicaciones", items: ["Templates para clientes", "Comunicación a la industria", "Registro de comunicaciones", "Cierre y lecciones aprendidas"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_44_01_AM.png?v=1777985143`,
    previewImages: [
      { src: `${cdn}/CHK-GIO-001_Checklist_Gestion_Incidente_RAN20-8-02.png?v=1778034180`, alt: "Vista previa del checklist de gestión de incidentes" },
      { src: `${cdn}/HER-GIO-001_Registro_Incidentes_RAN20-8-02.png?v=1778034180`, alt: "Vista previa del registro de incidentes" },
      { src: `${cdn}/HER-GIO-002_Plantilla_Reporte_CMF_RAN20-8-2.png?v=1778034180`, alt: "Vista previa de la plantilla de reporte a la CMF" },
    ],
    storagePath: "toolkits/toolkit-ran-20-8.zip",
  },
  {
    id: "toolkit-ran-20-7",
    name: "Toolkit RAN 20-7 — Gestión de Terceros",
    shortName: "RAN 20-7",
    description:
      "Implementa la RAN 20-7 con due diligence, contratos, monitoreo, externalización de servicios y un dashboard de gestión de proveedores.",
    price: 100000,
    category: "Terceros",
    decisionLabel: "Evaluar y controlar proveedores críticos",
    documentCount: "41 archivos",
    formats: "24 Word + 13 Excel + anexos",
    contents: ["41 archivos organizados", "24 Word + 13 Excel", "1 PDF + 3 presentaciones", "90 días de soporte"],
    idealFor: "Organizaciones que externalizan servicios o procesos y necesitan evaluar, contratar y monitorear proveedores de forma consistente.",
    outcome: "Un proceso trazable para clasificar terceros, evaluar riesgos, acordar controles, monitorear desempeño y gestionar la salida.",
    documentGroups: [
      { title: "Evaluación y selección", items: ["Ficha de proveedor", "Due diligence", "Criterios de criticidad", "Matriz de riesgos"] },
      { title: "Contratación", items: ["Cláusulas contractuales", "Requisitos de seguridad", "Acuerdos de nivel de servicio", "Plan de salida"] },
      { title: "Monitoreo", items: ["Evaluación periódica", "Informe de evaluación", "Dashboard de proveedores", "Gestión de incidentes"] },
    ],
    coverImage: `${cdn}/ChatGPT_Image_May_5_2026_08_42_56_AM.png?v=1777985143`,
    previewImages: [
      { src: `${cdn}/captura_08_Checklist_DD.png?v=1778034097`, alt: "Vista previa del checklist de due diligence" },
      { src: `${cdn}/captura_03_Matriz_Riesgos.png?v=1778034097`, alt: "Vista previa de la matriz de riesgos de proveedores" },
      { src: `${cdn}/captura_09_Contrato_Marco.png?v=1778034097`, alt: "Vista previa del contrato marco de proveedores" },
    ],
    storagePath: "toolkits/toolkit-ran-20-7.zip",
  },
]

export function getStoreProduct(id: string) {
  return storeProducts.find((product) => product.id === id)
}

export function formatCLP(value: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value)
}
