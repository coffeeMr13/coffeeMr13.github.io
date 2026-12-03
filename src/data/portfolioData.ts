export interface IncidentTicket {
  id: string;
  priority: string;
  zone: string;
  title: string;
  symptom: string;
  device: string;
  protocol: string[];
  resolutionTime: string;
}

export interface GalleryWork {
  id: string;
  title: string;
  category: string;
  description: string;
  src: string;
  alt: string;
}

export const CANDIDATE_PROFILE = {
  fullName: 'Caio Alexandre Silva Claro',
  shortName: 'Caio Silva',
  handle: 'coffeeMr13',
  roleTarget: 'Soporte IT Onsite · Hardware de Almacén y Sistemas',
  location: 'Ocaña, Toledo (a 11 km de Ontígola)',
  availability: 'Incorporación inmediata · Presencial · Turnos rotativos',
  phoneDisplay: '+34 642 69 79 59',
  phoneHref: 'tel:+34642697959',
  email: 'caiopra1@gmail.com',
  githubUrl: 'https://github.com/coffeeMr13',
  portfolioUrl: 'https://coffeemr13.github.io/',
  pdfFileName: 'CV_Caio_Silva_Soporte_IT.pdf'
};

export const ONSITE_TICKETS: IncidentTicket[] = [
  {
    id: 'INC-2041',
    priority: 'P1 · Operativa',
    zone: 'Pasillo Picking B · Wifi Industrial',
    title: 'Pérdida de conectividad y roaming lento en PDA de preparación',
    symptom: 'Terminal de radiofrecuencia desconectado del SGA al cambiar de pasillo entre estanterías metálicas.',
    device: 'PDA Zebra / Android Industrial',
    resolutionTime: '12 min in situ',
    protocol: [
      'Comprobación de intensidad RSSI y salto entre puntos de acceso (AP) en la zona afectada.',
      'Revisión de puerto PoE y estado del enlace en el armario de comunicaciones local.',
      'Validación de perfil Wi-Fi, renovación de IP DHCP y prueba de lectura de bulto en tiempo real.'
    ]
  },
  {
    id: 'INC-2048',
    priority: 'P2 · Puesto Packing',
    zone: 'Línea de Expediciones 04',
    title: 'Fallo de lectura en pistola escáner e impresión térmica de etiquetas',
    symptom: 'El lector de códigos no transmite al equipo del puesto y la impresora de etiquetas emite en blanco.',
    device: 'Pistola escáner USB/BT + Impresora térmica',
    resolutionTime: '15 min in situ',
    protocol: [
      'Verificación física de cableado USB/RS232, base de carga y emparejamiento del escáner.',
      'Sustitución rápida por unidad de respaldo (swap) para no detener el ritmo de la línea.',
      'Calibrado de sensores de etiqueta, limpieza de cabezal térmico y prueba de cola de impresión.'
    ]
  },
  {
    id: 'INC-2053',
    priority: 'P2 · Despliegue',
    zone: 'Muelle de Carga Norte',
    title: 'Instalación, conexionado y alta de nuevo puesto de trabajo',
    symptom: 'Necesidad operativa de habilitar un nuevo punto de control para campaña de alto volumen.',
    device: 'PC de puesto + Monitor + Switch de acceso + Lector',
    resolutionTime: '35 min completos',
    protocol: [
      'Tendido y certificación visual de latiguillo Ethernet Cat6 hasta roseta y parcheo en rack.',
      'Montaje físico del equipo, periféricos, etiquetado de inventario y gestión de cableado seguro.',
      'Comprobación de acceso a red corporativa, impresora asignada y cierre documentado del ticket.'
    ]
  },
  {
    id: 'INC-2060',
    priority: 'P3 · Proveedores y Stock',
    zone: 'Cuarto IT y Almacén de Repuestos',
    title: 'Gestión de RMA con proveedor externo y control de repuestos críticos',
    symptom: 'Tres terminales con pantalla fracturada y batería degradada requieren reparación y reposición.',
    device: 'Lote PDAs y terminales móviles',
    resolutionTime: 'Seguimiento SLA 24h',
    protocol: [
      'Diagnóstico previo en taller para separar fallos de software de roturas físicas o placa.',
      'Registro de números de serie, apertura de RMA con proveedor y entrega de equipos de sustitución.',
      'Actualización de inventario mínimo de seguridad para garantizar cero paradas en el centro.'
    ]
  }
];

export const BLENDER_AND_3D_GALLERY: GalleryWork[] = [
  {
    id: 'valle',
    title: 'Valle en la niebla',
    category: 'Blender · Iluminación y atmósfera',
    description: 'Entorno low poly con profundidad volumétrica, vegetación modular y rocas.',
    src: './media/valle.webp',
    alt: 'Paisaje 3D en Blender con colinas verdes, abetos y niebla de profundidad'
  },
  {
    id: 'llaveros',
    title: 'Piezas personalizadas FDM',
    category: 'Impresión 3D · Producción',
    description: 'Series impresas en PLA con calibración de tolerancias y acabado bicolor.',
    src: './media/llaveros.webp',
    alt: 'Llaveros impresos en 3D con tipografía en relieve en varios colores'
  },
  {
    id: 'piezas',
    title: 'Mecanismos y utillaje 3D',
    category: 'Impresión 3D · Prototipado funcional',
    description: 'Rodamientos funcionales, geometrías técnicas y prototipos rápidos para taller.',
    src: './media/piezas.webp',
    alt: 'Conjunto de piezas blancas impresas en 3D incluyendo un rodamiento y formas mecánicas'
  },
  {
    id: 'mascara',
    title: 'Modelado por piezas acoplables',
    category: 'Blender · Ensamblaje',
    description: 'División de malla en módulos imprimibles con textura superficial.',
    src: './media/mascara.webp',
    alt: 'Modelo 3D gris de una máscara dividida en dos piezas acoplables'
  },
  {
    id: 'cogumelo',
    title: 'Escena modular Cogumelo',
    category: 'Blender · Composición',
    description: 'Modelado orgánico e iluminación de escena en tiempo real.',
    src: './media/cogumelo.webp',
    alt: 'Escena 3D en desarrollo en Blender con personaje, seta y tubería'
  },
  {
    id: 'capi',
    title: 'Bosque con partículas',
    category: 'Blender · Sistemas de partículas',
    description: 'Distribución procedimental de vegetación e iluminación HDRI.',
    src: './media/capi.webp',
    alt: 'Escena de bosque 3D en Blender con abetos, abedules y hierba por partículas'
  }
];

export const HARDWARE_REPAIR_STEPS: GalleryWork[] = [
  {
    id: 'diagnostico',
    title: '1. Diagnóstico inicial',
    category: 'Evaluación en banco',
    description: 'Comprobación de panel dañado, líneas de fallo, consumo y estado externo del chasis.',
    src: './media/movil-roto.webp',
    alt: 'Smartphone con pantalla fracturada y herramienta de apertura sobre mesa de trabajo'
  },
  {
    id: 'desmontaje',
    title: '2. Desmontaje y seguridad',
    category: 'Apertura limpia',
    description: 'Extracción segura de tapa, desconexión de flexibles y retirada controlada de batería.',
    src: './media/movil-abierto.webp',
    alt: 'Smartphone desmontado con batería extraída y cables flexibles visibles'
  },
  {
    id: 'placa',
    title: '3. Inspección de placa base',
    category: 'Electrónica interna',
    description: 'Revisión visual de conectores FPC, blindajes, bobinas y puntos de contacto antes del cierre.',
    src: './media/placa.webp',
    alt: 'Primer plano de una placa base electrónica con chips, conectores y bobinas'
  }
];

export const ARDUINO_NFC_SNIPPET = `// Sketch real: Lectura NFC/RFID MFRC522 por bus SPI (Arduino Uno)
#include <SPI.h>
#include <MFRC522.h>
#define RST_PIN 9
#define SS_PIN  10

MFRC522 mfrc522(SS_PIN, RST_PIN);

void loop() {
  if (!mfrc522.PICC_IsNewCardPresent()) return;
  if (!mfrc522.PICC_ReadCardSerial()) return;

  Serial.print(F("UID de la tarjeta:"));
  for (byte i = 0; i < mfrc522.uid.size; i++) {
    Serial.print(mfrc522.uid.uidByte[i] < 0x10 ? " 0" : " ");
    Serial.print(mfrc522.uid.uidByte[i], HEX);
  }
  Serial.println();
}`;
