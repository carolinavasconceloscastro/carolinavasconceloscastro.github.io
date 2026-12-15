# Auditoría y dirección creativa del portfolio

Publicado en `main` · diciembre 2026

## Conclusión

Las dos webs dicen cosas parecidas con dos voces distintas y ninguna demuestra el talento: lo describen. El rediseño une la credibilidad de `carolinavasconceloscastro.github.io` con la personalidad de `welcometocarolina` y convierte la tesis («de la ambigüedad a algo construible») en cosas que se pueden tocar: un tablero que se ordena solo, un prototipo funcional del Alarm Center y un simulador de priorización.

## 1. Auditoría

### carolinavasconceloscastro.github.io (portfolio PM)

**Código**
- Tres bloques `<style>` apilados (`portfolio-refinement-v3`, `portfolio-mobile-fix`) que se sobrescriben entre sí. Es la huella de iteraciones superpuestas, no de un sistema.
- **Bug visible:** la clase `.flow-step` se usa en el hero y en «How I work». La capa v3 la redefine como grid de 34px, así que el proceso de 6 pasos se renderiza con el texto aplastado en una columna de una palabra por línea.
- **Bug visible:** `alert_summary_light.png` y `alert_detail_light.png` tienen el contenido intercambiado. El «Step 01 · Alert summary» muestra el detalle y viceversa. Corregido en la rama.
- Errata en la imagen del resumen: «filter the alter list».
- Sin favicon, sin `og:image`, sin `lang` por página de caso, todo en un único HTML de 2.100 líneas.

**Estética**
- Mezcla de dos referentes ajenos: tokens de Apple (`#f5f5f7`, `#0071e3`, SF Pro) y luego paleta de Google (`#1a73e8`, puntos azul/amarillo/verde). El resultado es pulcro pero genérico: tarjetas redondeadas idénticas, sombras suaves, degradados decorativos.
- No hay un solo elemento memorable. El hero es una consola con 5 pasos que repite lo que dice el texto.

**Contenido**
- Bien escrito, honesto y con buen criterio («Confidential by design», línea temporal por capacidades y no por empresas).
- Demasiado largo y repetitivo: la idea discovery → prototype → scope → build aparece 4 veces.
- Ningún dato de impacto cuantificado. «Impact» es cualitativo.
- **Riesgo de confidencialidad:** el caso se presenta como anonimizado, pero nombraba el producto real dos veces, y las imágenes mostraban paradas reales de una ciudad identificable y una fecha concreta. Con eso se puede identificar al cliente. En la rama nueva he quitado el nombre, he inventado una ciudad ficticia y he sustituido todas las capturas originales por imágenes generadas desde el prototipo reconstruido.

**UX/UI y navegación**
- Página única de ~15.600 px. Los casos están incrustados en la home, así que no hay URL para compartir un caso concreto.
- En móvil la navegación desaparece casi por completo.
- Dos de las cuatro tarjetas de trabajo no llevan a nada, sin indicarlo.

**Posicionamiento**
- Claro: Product Manager con base técnica y UX. Pero se queda en «PM», no en el perfil Strategist / Builder / Creative Technologist que buscas.

### welcometocarolina («Carolina OS»)

**Código**
- Un único HTML de 132 KB con la foto embebida en base64 (47 KB) y un sistema de traducción EN/ES/PT en JavaScript bien resuelto.
- Usa `localStorage` para recordar el idioma: correcto.

**Estética**
- Muy derivada de Google: logotipo en `conic-gradient` con los cuatro colores de Google, fuente Roboto/Google Sans y pie «Material-inspired». Tiene personalidad, pero prestada, y el logotipo roza una marca registrada.
- La barra de búsqueda falsa («Search Carolina OS») es una buena idea de marca personal.

**Contenido**
- Aquí está tu voz: «I build product brains», «Not just a profile. A lab», el modelo de tres capas (User / Decision / System).
- Promete sin pruebas: «What I have already built» son 4 párrafos sin imágenes ni enlaces.
- Expone tu teléfono personal en una web pública.

**Posicionamiento**
- Más amplio y personal (UX/UI, design systems, advisory, marketing digital), pero difuso: no queda claro qué rol buscas.

## 2. Qué merece la pena conservar

| Conservado | De dónde | Cómo vive ahora |
| --- | --- | --- |
| «Product brains» y las tres capas | welcometocarolina | Sección *Method* interactiva con pestañas |
| «Not just a profile. A lab.» | welcometocarolina | Sección *The lab* con un prototipo real |
| Retrato | welcometocarolina | Extraído a `assets/img/carolina.jpg`, con el magenta como color de marca |
| Idiomas y formación FEUP | welcometocarolina | Bloque *About* |
| Caso Alarm Center | portfolio | Página propia con prototipo funcional y galería regenerada con datos ficticios |
| Caso plataforma multiproducto | portfolio | Página propia con mapa de ecosistema interactivo |
| Línea temporal por capacidades | portfolio | «Three careers, one skill», con lo que aporta cada etapa |
| Nota de confidencialidad | portfolio | Pie de página y de cada caso |
| Frase «A good product flow is not only a set of screens…» | portfolio | Cierre del caso plataforma |

Retirado: el teléfono, el nombre del producto, las calles reales, la estética Apple/Google, las secciones duplicadas de proceso y entregables, y las métricas de chips sin contenido.

## 3. Dirección creativa

**Idea:** *El tablero de trabajo.* Tu valor es ordenar lo desordenado y hacerlo tangible. La web lo hace delante del visitante en vez de contarlo.

**Color**
- Cobalto `#2340c9`: campo principal. Guiño al azulejo portugués y color propio, ni Apple ni Google.
- Papel blanco: lectura.
- Magenta `#e5007d`: única señal, sacada del retrato. Solo para lo que importa.
- Tinta `#15161c`. Tema oscuro automático según el sistema.

**Tipografía:** Schibsted Grotesk (400–900), una sola familia, alojada en el propio repo (licencia OFL). Titulares muy negros y apretados para la marca; cuerpo de 17px.

**Principios**
1. Mostrar antes que describir: cada afirmación clave tiene algo que se puede tocar.
2. Un solo momento de movimiento: el tablero del hero. El resto, quieto.
3. Solo métricas reales: las cifras de Q4 2026 son las que aporta Carolina; nada se estima ni se inventa.
4. Confidencialidad visible: datos ficticios señalados donde aparecen.

## 4. Rediseño publicado

Un único showcase en seis capítulos. Cada página termina con un panel que lleva al siguiente capítulo, un raíl bajo la cabecera muestra dónde estás y **Carolina OS** (⌘K, Ctrl+K o `/`) permite saltar a cualquier capítulo, caso o prototipo.

| Capítulo | Página | Contenido |
| --- | --- | --- |
| Puerta de entrada | `welcometocarolina` | Saludo en inglés, español y portugués, retrato y cinco puertas a los capítulos |
| 0 · Prologue | `index.html` | Tablero que ordena 8 notas reales del caso en Problem / User / Prototype / Scope, la historia en cinco capítulos y dos casos destacados |
| 1 · Profile | `about.html` | Trayectoria en tres etapas, skills como sistema, iniciativas («Not just a profile. A lab.») |
| 2 · Method | `method.html` | Las tres capas del product brain, el ciclo discovery-to-delivery y seis principios |
| 3 · Work | `work/index.html` | Casos, reglas de anonimización y dos casos «write-up in progress» |
| 3.1 | `work/alarm-center.html` | Prototipo funcional: ordenar líneas, abrir alertas, gráfico horario, segmento y paradas, revisar, descartar con deshacer, modo claro y oscuro. Cinco decisiones de diseño |
| 3.2 | `work/mobility-platform.html` | Mapa interactivo de cinco productos, retos, modelo operativo, flujo de decisión, cifras de Q4 2026 e impacto |
| 3.3 | `work/prototypes.html` | Estantería de ocho proyectos con galerías de pantallas reales de prototipos, demos guiadas y presentaciones (anonimizadas: nombres, lugares y cifras ficticios, logos ocultos, mapas sin fondo) y un planificador de electrificación funcional |
| 4 · Lab | `lab.html` | Simulador de alcance y demo guiada de 6 pasos |
| 5 · Next | `contact.html` | Roles, dominios, idiomas, email con botón de copiar y LinkedIn |

**Técnica:** HTML, CSS y JavaScript sin dependencias ni build. Transiciones entre páginas con View Transitions donde el navegador lo soporta, accesible por teclado, foco visible, `prefers-reduced-motion` respetado, responsive hasta 360px, `og:image` y favicon.

## 5. Estado

**Resuelto**
- Anonimización completa: sin nombres de producto, empresa, cliente ni lugares reales. Las imágenes se generan desde el prototipo con datos ficticios.
- Historial de `main` reducido a un único commit limpio. Ramas y propuestas antiguas eliminadas.
- `welcometocarolina` convertido en la puerta de entrada, con la misma identidad, en lugar de una segunda web paralela.
- Selector EN/ES/PT conservado en la puerta de entrada.
- Pantallas reales de 6 proyectos, anonimizadas antes de capturarlas y revisadas una a una.
- Cifras reales de Q4 2026 (2 M€ en producto, 1 M€ en proyectos) en la portada, el perfil y el caso plataforma.
- Errores de la versión anterior corregidos (CSS del proceso, imágenes intercambiadas, errata).

**Mejoras opcionales para el futuro**
1. Escribir los casos Location intelligence y HMI, o retirarlos.
2. Traducir los capítulos al español y al portugués.
3. La PR #1 cerrada conserva una referencia interna a commits antiguos. Solo el soporte de GitHub puede eliminarla.

## Publicación

Publicado en `main` el 15 de diciembre de 2026. GitHub Pages sirve:

- Portfolio: https://carolinavasconceloscastro.github.io
- Puerta de entrada: https://carolinavasconceloscastro.github.io/welcometocarolina/
