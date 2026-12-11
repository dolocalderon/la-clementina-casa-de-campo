# Redesign landing: La Clementina
Objective: implement the approved design (artifact ec0ade3f) in this React project. Branch `feat/redesign-landing` from `develop`.
Delivery: ask-on-risk; forecast about 900 authored lines. Tests: `node --test` for pure logic (no UI test runner in the project); UI checked in the browser.

## Specs
- S1 Approved design, user's words: "Me cierra" to soft sage/sand/ivory, Cormorant Garamond + Jost, leaf logo, floating menu, arch photo section "El lugar", photo blocks, moments selector, swipe gallery.
- S2 "No inventes: Capacidad máxima de personas. Precios. Paquetes de alquiler. Disponibilidad. Servicios de catering. Decoración. Personal. Equipamiento adicional. Condiciones comerciales. Servicios que no estén confirmados."
- S3 Real photos from https://dolocalderon.github.io/campo/ only.
- S4 Contact: Nombre, Apellido, Teléfono, Email, Mensaje; WhatsApp 2235-267138; laclementina.casadecampo@gmail.com. "No implementes envíos de formularios ficticios ni confirmaciones de contacto si no existe una integración funcional."
- S5 Address "Calle 475 esquina Av. Antártida, Mar del Plata, Argentina" with a Google Maps link.
- S6 Responsive, mobile navigation, enlargeable gallery with navigation, reduced motion respected, fast loading.

## Tasks
- T1 Content, photos, inquiry message logic (S2, S3, S4, S5) · inline · done (69f5903)
- T2 Page sections, styles, metadata (S1, S6) · inline · done (69f5903)
- T3 Browser validation desktop and mobile (S1-S6) · inline · done (69f5903)

## Log
- L2 2026-12-10: user approved the design ("Me cierra") and asked "Sí, implementalo". The original SPEC is L1 below.
- L3 2026-12-10: nine source files were already 0 bytes and uncommitted before this work; they are rebuilt here.
- L4 2026-12-10: verified: node --test 2/2 (RED first for T1), lint and build clean, browser at 1440x900 and 375x812 (gallery, menu, form links, no horizontal scroll, no console errors).
- L5 2026-12-10: user asked for one last merged version, based mostly on the current code, plus the decision-oriented canvas: facts strip (replaces marquee), "Antes de reservar" questions, and a short form ("el formulario es mucho"). Supersedes the five-field list in S4.
- L1 original request, verbatim:

~~~text
SPEC – Rediseño Integral de La Clementina | Casa de Campo
1. Objetivo general
Quiero realizar un rediseño integral de la página web de La Clementina – Casa de Campo (https://dolocalderon.github.io/campo/) , transformándola en una web moderna, elegante, visualmente atractiva y orientada a promocionar el alquiler del espacio para eventos y celebraciones.
El objetivo no es simplemente actualizar el diseño existente, sino replantear completamente la experiencia visual, la estructura, la navegación y la presentación del establecimiento.
La web debe transmitir desde el primer momento lo que significa pasar un día o celebrar un evento en una casa quinta: naturaleza, tranquilidad, espacios verdes, pileta, reuniones, celebraciones, familia, amigos y momentos especiales.
Quiero que el resultado tenga una identidad visual propia, profesional y cuidada. Debe parecer la página de un establecimiento real dedicado a eventos, no una plantilla genérica de una inmobiliaria o de un salón de fiestas.
La prioridad es vender la experiencia del lugar y generar consultas de potenciales clientes.
2. Referencias y contexto del proyecto
Existen dos referencias fundamentales para realizar este trabajo:
2.1. Página web original
https://dolocalderon.github.io/campo/
Esta página representa la versión original del establecimiento y debe utilizarse como referencia para conocer:

* La identidad de La Clementina.
* La información institucional.
* Las instalaciones y características del predio.
* Las fotografías originales.
* La ubicación.
* Los medios de contacto.
* Las secciones y contenidos que actualmente existen.

Analizá todas las secciones de la página original, no solamente el inicio.
2.2. Proyecto actual
El proyecto que acompaña este SPEC es la nueva versión sobre la que se debe trabajar.
IMPORTANTE: El proyecto adjunto es la base de desarrollo. No quiero que desarrolles una página independiente ni que crees otro proyecto desde cero sin necesidad.
Primero inspeccioná su estructura, tecnologías, componentes, recursos y funcionalidades.
Utilizá el proyecto existente como punto de partida y realizá sobre él el rediseño integral.
2.3. Relación entre ambas referencias
La página original funciona como referencia de contenido, identidad e información del establecimiento.
El proyecto actual funciona como base tecnológica para implementar la nueva experiencia.
No es necesario reproducir el diseño original. De hecho, quiero que lo cuestiones y propongas una solución visual considerablemente superior.
3. Identidad y concepto visual
Quiero que la nueva web tenga una estética que combine:

* Elegancia.
* Naturaleza.
* Calidez.
* Exclusividad.
* Tranquilidad.
* Experiencias al aire libre.
* Celebraciones y encuentros.

La identidad debe transmitir la sensación de estar en una casa quinta donde las personas pueden desconectarse de la rutina y disfrutar de un espacio natural.
Dirección estética
Tomá como referencia conceptual las páginas de casas de campo, estancias boutique, quintas para eventos y alojamientos rurales de categoría.
No quiero una estética demasiado corporativa ni tampoco excesivamente rústica.
Busco un equilibrio entre lo natural y lo sofisticado.
Paleta de colores sugerida
Podés proponer variaciones, pero me gustaría explorar una identidad basada en:

* Verde oliva.
* Verde bosque.
* Beige cálido.
* Blanco natural.
* Tonos arena.
* Marrones suaves.
* Detalles en dorado apagado o colores tierra.

Los colores deben integrarse naturalmente con las fotografías del establecimiento.
Tipografía
Utilizá una combinación tipográfica elegante:

* Una tipografía serif para títulos principales y frases destacadas.
* Una tipografía sans-serif moderna para textos, botones y elementos de navegación.

Buscá una identidad editorial, elegante y con personalidad.
Recursos visuales
Podés utilizar:

* Fotografías grandes.
* Imágenes a pantalla completa.
* Composiciones editoriales.
* Superposiciones de texto.
* Bordes sutiles.
* Animaciones suaves.
* Transiciones elegantes.
* Elementos decorativos inspirados en la naturaleza.

Evitá:

* Diseños excesivamente cargados.
* Tarjetas genéricas repetidas.
* Gradientes innecesarios.
* Animaciones exageradas.
* Elementos que parezcan de una plantilla prediseñada.
* Exceso de iconos y elementos decorativos.

4. Estructura y organización de la nueva web
Tenés libertad para reorganizar completamente las secciones.
No es obligatorio mantener la estructura actual de Inicio, Nosotros, Galería y Contacto si encontrás una organización más efectiva.
Sin embargo, la web debe contemplar como mínimo los siguientes contenidos y objetivos.
4.1. Inicio – Presentación principal
Esta es la sección más importante de toda la web.
Debe generar impacto visual inmediatamente.
Quiero que al ingresar el usuario encuentre una imagen o composición audiovisual protagonista del establecimiento, preferentemente mostrando el parque, la casa, la pileta o una combinación de estos elementos.
La presentación debe incluir:

* Nombre La Clementina.
* Una frase principal que transmita la experiencia.
* Una breve descripción.
* Una llamada a la acción para consultar disponibilidad o realizar una consulta.
* Una navegación clara hacia el resto de la página.

Como orientación conceptual, se pueden explorar frases como:
"Un lugar para encontrarse, celebrar y disfrutar."
"Naturaleza, momentos únicos y experiencias para recordar."
No es obligatorio utilizar estas frases. Podés proponer textos mejores.
El inicio debe permitir entender rápidamente qué es La Clementina y qué ofrece.
4.2. Presentación del establecimiento
Crear una sección que presente La Clementina como casa de campo.
Debe comunicar:

* Qué es el establecimiento.
* Qué tipo de experiencias permite realizar.
* Qué lo hace especial.
* Por qué es un lugar ideal para compartir un evento o pasar un día diferente.

La comunicación debe ser cálida, cercana y comercial.
No quiero textos institucionales demasiado extensos.
4.3. Espacios e instalaciones
Crear una sección visual que permita conocer las diferentes instalaciones del establecimiento.
Utilizar la información real disponible:

* Predio de 12.000 m².
* Amplios espacios verdes.
* Casa con grandes ventanales.
* Cocina integrada.
* Baño.
* Parrilla de 1,40 metros.
* Pileta.

Cada espacio debe tener una presentación visual atractiva.
Podés utilizar composiciones asimétricas, imágenes de diferentes tamaños, bloques editoriales o cualquier recurso que mejore la experiencia.
No es necesario utilizar tarjetas tradicionales.
La idea es que el visitante pueda imaginar cómo sería disfrutar de cada espacio.
No inventes instalaciones, servicios o comodidades que no estén documentados.
4.4. Experiencias y eventos
Esta sección debe mostrar las posibilidades de uso del establecimiento.
Actualmente, la comunicación original menciona eventos sociales, eventos corporativos y encuentros personales.
Podés desarrollar una presentación visual que contemple:

* Celebraciones y reuniones familiares.
* Encuentros con amigos.
* Eventos sociales.
* Eventos corporativos.
* Jornadas de descanso y recreación.

Estos contenidos deben presentarse como posibilidades de uso, no como servicios adicionales que necesariamente ofrece el establecimiento.
Buscá transmitir sensaciones y experiencias.
4.5. Galería de imágenes
La galería es fundamental porque las fotografías son uno de los principales elementos de decisión para alguien que está buscando una quinta.
Quiero una galería visualmente atractiva y moderna.
Podés explorar:

* Grillas asimétricas.
* Masonry.
* Galerías editoriales.
* Fotografías en distintos formatos.
* Visualización ampliada de imágenes.
* Navegación entre fotografías.
* Transiciones suaves.

La galería debe ser responsive y permitir una buena visualización tanto en escritorio como en dispositivos móviles.
Importante: aprovechá las fotografías originales disponibles en el proyecto y en la página anterior.
No reemplaces fotografías reales del establecimiento por imágenes genéricas de otras quintas.
Si faltan fotografías, identificá los espacios que necesitan material adicional y utilizá recursos temporales claramente identificados.
4.6. Ubicación
Incorporar una sección que permita conocer dónde se encuentra La Clementina.
Dirección publicada:
Calle 475 esquina Av. Antártida, Mar del Plata, Argentina.
Podés incorporar un mapa de Google Maps o un enlace para abrir la ubicación y obtener indicaciones.
El objetivo es facilitar que los interesados puedan identificar dónde se encuentra el establecimiento.
4.7. Contacto y consultas
Esta sección debe estar especialmente optimizada para generar consultas.
La página original cuenta con un formulario que contempla:

* Nombre.
* Apellido.
* Teléfono.
* Email.
* Mensaje.

Conservar esta posibilidad, pero rediseñarla completamente.
Quiero que el contacto sea simple, intuitivo y visualmente atractivo.
Incorporar también accesos directos a los canales existentes:
WhatsApp: 2235-267138.
Email: laclementina.casadecampo@gmail.com.
Evaluá la posibilidad de incorporar un botón flotante de WhatsApp que permanezca accesible durante la navegación.
Las llamadas a la acción deben ser claras y estar distribuidas estratégicamente en diferentes secciones.
No implementes envíos de formularios ficticios ni confirmaciones de contacto si no existe una integración funcional.
5. Experiencia de usuario y navegación
La navegación debe ser simple, intuitiva y consistente.
Quiero que el usuario pueda:

1. Conocer rápidamente el establecimiento.
2. Descubrir sus instalaciones.
3. Visualizar fotografías reales.
4. Entender qué tipo de eventos puede realizar.
5. Consultar la ubicación.
6. Contactarse fácilmente.

Analizá si conviene utilizar:

* Una navegación superior fija.
* Un menú minimalista.
* Navegación por anclas.
* Una estructura de página única con diferentes secciones.
* Páginas independientes cuando realmente aporten valor.

Tenés libertad para elegir la mejor alternativa.
La navegación debe mantener una identidad coherente y no competir visualmente con las fotografías.
Las llamadas a la acción deben tener una jerarquía clara.
6. Diseño responsive
El diseño debe estar pensado para todos los dispositivos.
Prestá especial atención a:

* Computadoras de escritorio.
* Notebooks.
* Tablets.
* Celulares.

La versión móvil es especialmente importante porque muchos potenciales clientes probablemente ingresen desde redes sociales o enlaces compartidos.
No quiero una versión de escritorio reducida para celular.
Adaptá las composiciones, fotografías, tipografías, navegación y botones para que cada dispositivo tenga una experiencia propia y bien resuelta.
7. Animaciones e interacciones
Quiero que la web tenga una experiencia moderna y dinámica, pero sin perder elegancia.
Podés incorporar:

* Animaciones de entrada al hacer scroll.
* Transiciones entre secciones.
* Efectos sutiles sobre imágenes.
* Aparición progresiva de textos.
* Animaciones en botones.
* Efectos parallax moderados.
* Transiciones en la galería.
* Microinteracciones en elementos interactivos.

Las animaciones deben acompañar la experiencia, no distraer.
Evitá efectos pesados que afecten el rendimiento.
Respetá las preferencias de movimiento reducido del sistema cuando corresponda.
8. Contenido e información
La información del establecimiento debe mantenerse fiel a las fuentes disponibles.
No inventes:

* Capacidad máxima de personas.
* Precios.
* Paquetes de alquiler.
* Disponibilidad.
* Servicios de catering.
* Decoración.
* Personal.
* Equipamiento adicional.
* Condiciones comerciales.
* Servicios que no estén confirmados.

Si detectás información faltante que sería útil para mejorar la comunicación comercial, documentala como contenido pendiente de confirmación.
Podés mejorar la redacción de los textos originales para conseguir una comunicación más profesional, atractiva y natural.
La página debe estar redactada en español, utilizando un lenguaje cercano y natural para el público argentino.
9. Análisis técnico del proyecto
Antes de realizar modificaciones, inspeccioná completamente el proyecto.
Identificá:

* Estructura de carpetas.
* Framework y tecnologías.
* Versiones y dependencias.
* Arquitectura.
* Componentes existentes.
* Hojas de estilo.
* Imágenes y recursos multimedia.
* Configuraciones.
* Navegación.
* Funcionalidades implementadas.

Revisá especialmente qué partes del nuevo proyecto ya están desarrolladas y cuáles necesitan ser reemplazadas.
No generes una estructura paralela innecesariamente.
Aprovechá los recursos existentes cuando sean adecuados.
Podés reorganizar componentes y estilos si es necesario para conseguir un resultado de mejor calidad.
No agregues dependencias sin una justificación concreta.
10. Metodología de trabajo
Quiero que el trabajo se realice de manera ordenada y progresiva.
Etapa 1 – Análisis
Antes de programar:

* Inspeccionar el proyecto completo.
* Revisar la página original.
* Identificar todos los recursos disponibles.
* Analizar las fotografías.
* Inventariar las funcionalidades existentes.
* Identificar problemas y oportunidades de mejora.

Etapa 2 – Definición del rediseño
Definir:

* Nueva identidad visual.
* Paleta de colores.
* Tipografías.
* Estructura de navegación.
* Organización de secciones.
* Composición visual.
* Componentes reutilizables.
* Interacciones y animaciones.

No te limites a copiar el diseño actual.
Quiero que tomes decisiones de diseño fundamentadas y que propongas una solución integral.
Etapa 3 – Implementación
Una vez comprendido el proyecto y definido el enfoque, implementar el rediseño.
La prioridad es conseguir una experiencia visual consistente en toda la web.
No quiero que solamente se rediseñe el inicio y queden las demás secciones con el diseño anterior.
Todas las páginas y secciones deben formar parte de una misma identidad visual.
Etapa 4 – Validación
Una vez implementado:

* Revisar todas las secciones.
* Comprobar la navegación.
* Verificar los enlaces.
* Comprobar los formularios.
* Validar los accesos a WhatsApp y email.
* Revisar las fotografías.
* Comprobar el responsive.
* Verificar las animaciones.
* Revisar tiempos de carga.
* Corregir inconsistencias visuales y funcionales.

No des por terminado el trabajo solamente porque la aplicación compila.
Inspeccioná visualmente el resultado y realizá los ajustes necesarios.
11. Prioridades del rediseño
Ordená las decisiones de diseño según las siguientes prioridades:

1. Impacto visual: generar una primera impresión memorable.
2. Presentación del establecimiento: transmitir claramente qué es La Clementina.
3. Fotografías: mostrar el lugar de manera atractiva y realista.
4. Conversión: facilitar las consultas de potenciales clientes.
5. Experiencia de usuario: conseguir una navegación intuitiva.
6. Identidad visual: mantener coherencia y personalidad en toda la web.
7. Responsive: garantizar una experiencia excelente en celulares.
8. Rendimiento: conseguir una web rápida y optimizada.
9. Mantenibilidad: mantener una estructura de código ordenada.

12. Resultado esperado
Quiero una transformación integral de la web.
La nueva versión debe sentirse como una página completamente renovada, con una identidad visual profesional, elegante y atractiva.
Al ingresar, el visitante debe poder imaginarse disfrutando del lugar, organizando una celebración o compartiendo un día especial con sus seres queridos.
La fotografía, la composición visual, la tipografía y la comunicación deben trabajar en conjunto para transmitir esa experiencia.
No busco simplemente una web que tenga colores más modernos o componentes más lindos.
Busco una página que:

* Destaque visualmente.
* Transmita confianza.
* Muestre el establecimiento de manera atractiva.
* Genere interés.
* Facilite las consultas.
* Tenga personalidad propia.
* Sea fácil de navegar.
* Funcione perfectamente en todos los dispositivos.

Tenés libertad creativa para replantear completamente el diseño, la estructura y la experiencia de usuario. No conserves decisiones visuales solamente porque ya existen.
La prioridad es conseguir la mejor versión posible de La Clementina – Casa de Campo, respetando la información real del establecimiento y utilizando el proyecto actual como base de desarrollo.
El resultado final debe sentirse como una web profesional de una casa quinta dedicada a experiencias y eventos, no como una actualización superficial de la página anterior.
~~~
