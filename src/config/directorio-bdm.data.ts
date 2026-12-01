// Directorio de directoras de la BDM (MVP "Lista de directoras", 18/11/2026).
// Datos de ejemplo para la demo: nombres y códigos inventados.

export type EstadoPoderosa = 'proyecta' | 'en-camino' | 'no-proyecta'
export type SegmentoId = 'nueva' | 'cuadranteD' | 'formadora'

export interface DirectoraBdm {
  nombre: string
  codigo: string
  estatus: 'JNR' | 'SNR'
  /** Relación en la genealogía y de quién es hija (como en las cards de Gestión de BDM). */
  relacion: 'Hija' | 'Nieta'
  de: string
  cuadrante: 'A' | 'B' | 'C' | 'D'
  potencialFormadora: boolean
  /** Nueva Directora: menos de 2 años como directora. */
  nueva: boolean
  /** Enganche PAR actual: N° de estrellas (0–6). */
  estrellas: number
  liderPoderosa: EstadoPoderosa
  /** Metas de la campaña: avance real vs proyección (venta en soles). Coherentes con el cuadrante (MRM × PPED). */
  metas: MetasBdm
}

export interface MetaBdm {
  real: number
  meta: number
}

export interface MetasBdm {
  ventaGP: MetaBdm
  activas: MetaBdm
  pped: MetaBdm
  reactivas: MetaBdm
  retenidas: MetaBdm
}

export const BDM = {
  nombre: 'Allison Paredes',
  coordinacion: 'Coordinación Lima Norte',
}

/** Chips principales: los 3 segmentos de la metodología, al mismo nivel y combinables por intersección. */
export const SEGMENTOS: { id: SegmentoId; etiqueta: string; cumple: (d: DirectoraBdm) => boolean }[] = [
  { id: 'nueva', etiqueta: 'Nuevas Directoras < 2 años', cumple: (d) => d.nueva },
  { id: 'cuadranteD', etiqueta: 'Cuadrante D', cumple: (d) => d.cuadrante === 'D' },
  { id: 'formadora', etiqueta: 'Potenciales Formadoras', cumple: (d) => d.potencialFormadora },
]

export const TEXTO_PODEROSA: Record<EstadoPoderosa, string> = {
  proyecta: 'Proyecta',
  'en-camino': 'En camino',
  'no-proyecta': 'No proyecta',
}

export const DIRECTORAS_BDM: DirectoraBdm[] = [
  { nombre: 'Rosa Cárdenas Puma', codigo: '2201845521', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 3, liderPoderosa: 'proyecta', metas: { ventaGP: { real: 238400, meta: 225000 }, activas: { real: 61, meta: 58 }, pped: { real: 7, meta: 6 }, reactivas: { real: 10, meta: 9 }, retenidas: { real: 47, meta: 45 } } },
  { nombre: 'Milagros Quispe Flores', codigo: '2201911687', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 2, liderPoderosa: 'en-camino', metas: { ventaGP: { real: 219800, meta: 210000 }, activas: { real: 57, meta: 55 }, pped: { real: 6, meta: 6 }, reactivas: { real: 9, meta: 8 }, retenidas: { real: 43, meta: 42 } } },
  { nombre: 'Daniela Izquierdo Ramos', codigo: '2202014155', estatus: 'JNR', relacion: 'Hija', de: 'Rosa C.', cuadrante: 'B', potencialFormadora: false, nueva: true, estrellas: 1, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 131500, meta: 125000 }, activas: { real: 33, meta: 35 }, pped: { real: 2, meta: 4 }, reactivas: { real: 4, meta: 5 }, retenidas: { real: 25, meta: 27 } } },
  { nombre: 'Camila López Li', codigo: '2202051190', estatus: 'JNR', relacion: 'Nieta', de: 'Milagros Q.', cuadrante: 'D', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 42300, meta: 110000 }, activas: { real: 12, meta: 30 }, pped: { real: 0, meta: 3 }, reactivas: { real: 1, meta: 4 }, retenidas: { real: 9, meta: 23 } } },
  { nombre: 'Mauricio Ramírez Soto', codigo: '2201733408', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'C', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'en-camino', metas: { ventaGP: { real: 151200, meta: 190000 }, activas: { real: 40, meta: 50 }, pped: { real: 6, meta: 5 }, reactivas: { real: 5, meta: 8 }, retenidas: { real: 34, meta: 40 } } },
  { nombre: 'Esmeralda Vega Torres', codigo: '2202098812', estatus: 'JNR', relacion: 'Nieta', de: 'Rosa C.', cuadrante: 'D', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 38900, meta: 110000 }, activas: { real: 11, meta: 30 }, pped: { real: 1, meta: 3 }, reactivas: { real: 0, meta: 4 }, retenidas: { real: 8, meta: 23 } } },
  { nombre: 'Patricia Huamán Rojas', codigo: '2201652290', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 4, liderPoderosa: 'proyecta', metas: { ventaGP: { real: 251700, meta: 235000 }, activas: { real: 66, meta: 62 }, pped: { real: 8, meta: 7 }, reactivas: { real: 12, meta: 10 }, retenidas: { real: 50, meta: 48 } } },
  { nombre: 'Lorena Castillo Paz', codigo: '2201988034', estatus: 'JNR', relacion: 'Hija', de: 'Patricia H.', cuadrante: 'A', potencialFormadora: true, nueva: true, estrellas: 2, liderPoderosa: 'en-camino', metas: { ventaGP: { real: 137600, meta: 130000 }, activas: { real: 37, meta: 36 }, pped: { real: 5, meta: 4 }, reactivas: { real: 6, meta: 5 }, retenidas: { real: 29, meta: 28 } } },
  { nombre: 'Gisela Mori Zapata', codigo: '2201577613', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'D', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 96400, meta: 180000 }, activas: { real: 26, meta: 48 }, pped: { real: 1, meta: 5 }, reactivas: { real: 2, meta: 7 }, retenidas: { real: 21, meta: 38 } } },
  { nombre: 'Andrea Quispe Mamani', codigo: '2202110467', estatus: 'JNR', relacion: 'Nieta', de: 'Patricia H.', cuadrante: 'C', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 72800, meta: 115000 }, activas: { real: 22, meta: 31 }, pped: { real: 3, meta: 3 }, reactivas: { real: 2, meta: 4 }, retenidas: { real: 16, meta: 24 } } },
  { nombre: 'Verónica Ríos Salinas', codigo: '2201499150', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 5, liderPoderosa: 'proyecta', metas: { ventaGP: { real: 268900, meta: 245000 }, activas: { real: 70, meta: 64 }, pped: { real: 9, meta: 7 }, reactivas: { real: 13, meta: 11 }, retenidas: { real: 53, meta: 50 } } },
  { nombre: 'Brenda Salas Cueva', codigo: '2201866725', estatus: 'JNR', relacion: 'Nieta', de: 'Verónica R.', cuadrante: 'B', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 142300, meta: 135000 }, activas: { real: 34, meta: 37 }, pped: { real: 2, meta: 4 }, reactivas: { real: 3, meta: 5 }, retenidas: { real: 26, meta: 29 } } },
  { nombre: 'Diana Cabrera Luján', codigo: '2202135579', estatus: 'JNR', relacion: 'Nieta', de: 'Verónica R.', cuadrante: 'D', potencialFormadora: false, nueva: true, estrellas: 0, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 35200, meta: 110000 }, activas: { real: 10, meta: 30 }, pped: { real: 0, meta: 3 }, reactivas: { real: 1, meta: 4 }, retenidas: { real: 7, meta: 23 } } },
  { nombre: 'Lucía Herrera Campos', codigo: '2201620948', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'B', potencialFormadora: false, nueva: false, estrellas: 2, liderPoderosa: 'en-camino', metas: { ventaGP: { real: 198700, meta: 190000 }, activas: { real: 48, meta: 50 }, pped: { real: 3, meta: 5 }, reactivas: { real: 6, meta: 8 }, retenidas: { real: 37, meta: 40 } } },
  { nombre: 'Mónica Lazo Ugarte', codigo: '2201904376', estatus: 'JNR', relacion: 'Hija', de: 'Lucía H.', cuadrante: 'A', potencialFormadora: true, nueva: false, estrellas: 2, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 148900, meta: 140000 }, activas: { real: 39, meta: 38 }, pped: { real: 5, meta: 4 }, reactivas: { real: 6, meta: 5 }, retenidas: { real: 31, meta: 30 } } },
  { nombre: 'Rosa Maldonado Ccori', codigo: '2201788261', estatus: 'JNR', relacion: 'Hija', de: 'Lucía H.', cuadrante: 'D', potencialFormadora: false, nueva: false, estrellas: 0, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 61400, meta: 130000 }, activas: { real: 18, meta: 35 }, pped: { real: 0, meta: 4 }, reactivas: { real: 1, meta: 5 }, retenidas: { real: 13, meta: 27 } } },
  { nombre: 'Inés Ferrer Valdivia', codigo: '2201955103', estatus: 'JNR', relacion: 'Nieta', de: 'Mónica L.', cuadrante: 'C', potencialFormadora: false, nueva: false, estrellas: 1, liderPoderosa: 'no-proyecta', metas: { ventaGP: { real: 88200, meta: 125000 }, activas: { real: 25, meta: 34 }, pped: { real: 4, meta: 4 }, reactivas: { real: 3, meta: 5 }, retenidas: { real: 19, meta: 26 } } },
  { nombre: 'Paola Vásquez Neyra', codigo: '2201543389', estatus: 'SNR', relacion: 'Hija', de: 'Gabriela M.', cuadrante: 'A', potencialFormadora: false, nueva: false, estrellas: 3, liderPoderosa: 'en-camino', metas: { ventaGP: { real: 208300, meta: 200000 }, activas: { real: 53, meta: 52 }, pped: { real: 6, meta: 5 }, reactivas: { real: 8, meta: 8 }, retenidas: { real: 41, meta: 41 } } },
]
