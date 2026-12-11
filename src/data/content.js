// Facts come only from the original site (dolocalderon.github.io/campo).
// Do not add capacity, prices or services that the owners have not confirmed.
import atardecer from '../assets/photos/atardecer.webp'
import frente from '../assets/photos/frente.webp'
import pileta from '../assets/photos/pileta.webp'
import salon from '../assets/photos/salon.webp'
import panoramica from '../assets/photos/panoramica.webp'
import cocina from '../assets/photos/cocina.webp'
import parrilla from '../assets/photos/parrilla.webp'
import casa from '../assets/photos/casa.webp'
import banio from '../assets/photos/banio.webp'

export const site = {
  name: 'La Clementina',
  tagline: 'Casa de campo · Mar del Plata',
  address: 'Calle 475 esquina Av. Antártida',
  city: 'Mar del Plata, Argentina · CP 7600',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Calle+475+y+Av.+Ant%C3%A1rtida%2C+Mar+del+Plata',
  phone: '2235-267138',
  whatsapp: '5492235267138',
  email: 'laclementina.casadecampo@gmail.com',
  instagram: 'https://www.instagram.com/clementina_casadecampo/',
  facebook: 'https://www.facebook.com/profile.php?id=100090526024433',
}

export const navLinks = [
  { label: 'El lugar', href: '#lugar' },
  { label: 'Espacios', href: '#espacios' },
  { label: 'Momentos', href: '#momentos' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Cómo llegar', href: '#ubicacion' },
]

export const hero = {
  image: atardecer,
  alt: 'Atardecer sobre el parque de La Clementina, con agapantos en primer plano',
  description:
    'Parque, pileta, parrilla y una casa luminosa en un predio de 12.000 m² para celebrar y encontrarse.',
}

export const highlights = [
  { value: '12.000 m²', label: 'de predio' },
  { value: 'Salón', label: 'con ventanales' },
  { value: 'Cocina', label: 'integrada' },
  { value: '1,40 m', label: 'de parrilla' },
  { value: 'Pileta', label: 'en el parque' },
  { value: 'Baño', label: 'integrado' },
]

// Unconfirmed by the owners: ask, never state an answer.
export const questions = [
  { title: 'Precio', text: 'Según la fecha y lo que quieras hacer.' },
  { title: 'Cantidad de personas', text: 'Contanos cuántos son.' },
  { title: 'Horarios', text: 'Desde cuándo y hasta cuándo.' },
  { title: 'Qué incluye', text: 'Mobiliario, estacionamiento y si se puede dormir.' },
]

export const about = {
  image: panoramica,
  alt: 'Vista elevada del parque, los árboles y la casa',
  body: 'La Clementina es una casa de campo para celebrar o, simplemente, pasar un lindo día con tu familia, tus amigos, tu pareja o quien quieras. Árboles grandes, pasto para andar descalzo y la tranquilidad que hace falta para desconectar.',
  facts: [
    { value: '12.000 m²', label: 'de predio' },
    { value: '1,40 m', label: 'de parrilla' },
  ],
}

export const spaces = [
  {
    title: 'El salón de los ventanales',
    text: 'Amplio y luminoso, para la sobremesa larga y el brindis.',
    image: salon,
    alt: 'Salón con luces colgantes y ventanales al parque',
    className: 'min-h-[420px] md:col-span-4 md:min-h-[560px]',
  },
  {
    title: 'Pileta',
    text: 'Para los días de calor.',
    image: pileta,
    alt: 'Pileta rodeada de parque y árboles',
    position: '45% 80%',
    className: 'min-h-[420px] md:col-span-2 md:min-h-[560px]',
  },
  {
    title: 'Parrilla de 1,40 m',
    text: 'El asado se hace charlando, bajo los árboles.',
    image: parrilla,
    alt: 'Parrilla de ladrillo con leña en el parque',
    position: '65% 60%',
    className: 'min-h-[400px] md:col-span-2',
  },
  {
    title: 'Cocina integrada',
    text: 'Madera, piedra y lugar para cocinar entre varios.',
    image: cocina,
    alt: 'Cocina con muebles de madera y barra de piedra',
    className: 'min-h-[400px] md:col-span-2',
  },
  {
    title: 'Baño integrado',
    text: 'Dentro de la misma casa.',
    image: banio,
    alt: 'Baño de la casa',
    className: 'min-h-[400px] md:col-span-2',
  },
]

// Ways of using the place, not services the property provides.
export const moments = [
  {
    tab: 'En familia',
    title: 'Reuniones familiares',
    text: 'Cumpleaños, aniversarios y esa mesa en la que entran todos.',
    image: casa,
    alt: 'La casa de piedra y su jardín',
  },
  {
    tab: 'Con amigos',
    title: 'Encuentros con amigos',
    text: 'Asado al mediodía, pileta a la tarde y nadie apurado.',
    image: parrilla,
    alt: 'La parrilla en el parque',
  },
  {
    tab: 'Eventos sociales',
    title: 'Eventos sociales',
    text: 'Celebraciones con el parque como escenario.',
    image: salon,
    alt: 'El salón con sillones de madera',
  },
  {
    tab: 'Empresas',
    title: 'Eventos corporativos',
    text: 'Un cambio de aire para pensar y compartir con el equipo.',
    image: panoramica,
    alt: 'Panorámica del parque',
  },
  {
    tab: 'Día libre',
    title: 'Un día de descanso',
    text: 'Sin motivo especial. A veces alcanza con salir.',
    image: pileta,
    alt: 'La pileta entre árboles',
  },
]

export const photos = [
  { src: atardecer, alt: 'Atardecer con agapantos', width: 'md:w-[820px]' },
  { src: frente, alt: 'El frente de la casa y la fuente', width: 'md:w-[760px]' },
  { src: pileta, alt: 'La pileta', width: 'md:w-[640px]' },
  { src: salon, alt: 'El salón', width: 'md:w-[760px]' },
  { src: panoramica, alt: 'Panorámica del parque', width: 'md:w-[760px]' },
  { src: cocina, alt: 'La cocina', width: 'md:w-[600px]' },
  { src: parrilla, alt: 'La parrilla', width: 'md:w-[600px]' },
  { src: casa, alt: 'La casa de piedra', width: 'md:w-[760px]' },
  { src: banio, alt: 'El baño', width: 'md:w-[440px]' },
]

export const locationPhoto = casa
