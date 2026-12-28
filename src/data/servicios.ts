// Alle spanischen Leistungsseiten an einer Stelle: Startseite, Fußzeile und Querverweise lesen hier.
export interface ServicioLink {
  href: string;
  title: string;
  desc: string;
  img: string;
  w: number;
  h: number;
}

export const serviciosEs: ServicioLink[] = [
  { href: '/limpieza-de-casas/', title: 'Limpieza de casas y pisos', desc: 'Por horas, de forma regular o puntual. 13 € / hora.', img: 'cocina-domestica.jpeg', w: 1280, h: 720 },
  { href: '/limpieza-casas-rurales/', title: 'Casas rurales y segundas residencias', desc: 'Puesta a punto antes y después de la temporada.', img: 'cocina-rural-ladrillo.jpeg', w: 1280, h: 720 },
  { href: '/limpieza-de-comunidades/', title: 'Comunidades de vecinos', desc: 'Portales, escaleras, ascensores y garajes.', img: 'escalera.jpeg', w: 964, h: 1280 },
  { href: '/fin-de-obra/', title: 'Limpieza de fin de obra', desc: 'Sin polvo ni restos después de la reforma. Desde 4 € / m².', img: 'habitacion-limpia.jpeg', w: 964, h: 1280 },
  { href: '/tapiceria/', title: 'Sofás, colchones y tapicerías', desc: 'En tu casa, con Kärcher de inyección y extracción.', img: 'sofa-nuevo-despues.jpeg', w: 1280, h: 960 },
  { href: '/limpieza-de-cristales/', title: 'Limpieza de cristales', desc: 'Ventanas, galerías, mamparas y escaparates.', img: 'cristales-puerta.jpeg', w: 960, h: 1280 },
  { href: '/limpieza-profunda/', title: 'Limpieza profunda', desc: 'Cocina, baños, armarios y rincones a fondo.', img: 'cocina-rural-suelo.jpeg', w: 720, h: 1280 },
  { href: '/servicios/', title: 'Oficinas, locales y hostelería', desc: 'Mantenimiento periódico para negocios, con factura.', img: 'van-lateral.jpeg', w: 1280, h: 720 },
];

export const municipiosEs = [
  { href: '/limpieza-villarcayo/', name: 'Villarcayo' },
  { href: '/limpieza-medina-de-pomar/', name: 'Medina de Pomar' },
  { href: '/limpieza-valle-de-mena/', name: 'Valle de Mena' },
  { href: '/limpieza-trespaderne/', name: 'Trespaderne' },
];

// Eintrag im Google-Unternehmensprofil und direkter Link zum Bewerten.
export const googleMapsUrl = 'https://www.google.com/maps?cid=1235847882107378867';
export const googleReviewUrl = 'https://search.google.com/local/writereview?placeid=ChIJWURpAcInTw0Rs9xt2RmdJhE';
