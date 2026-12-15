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
3. Sin métricas inventadas: el impacto es cualitativo hasta que haya números reales.
4. Confidencialidad visible: datos ficticios señalados donde aparecen.

## 4. Rediseño

**Estructura**
- `index.html`
  - Hero: nombre, rol (*Digital product strategist, product builder and creative technologist*) y tablero interactivo con 8 notas reales del caso que se ordenan en Problem / User / Prototype / Scope.
  - Selected work: 2 casos destacados con visual y 2 marcados como «write-up in progress».
  - Method: *I build product brains*, tres capas con artefactos y un ejemplo real por capa.
  - Guided demo: un tour de 6 pasos con foco animado sobre el workspace del Alarm Center, el tipo de demo guiada que se usa con clientes.
  - The lab: simulador de alcance. Cambias la capacidad del equipo y la regla de priorización (valor vs. valor por semana) y ves qué entra en la release y qué porcentaje de valor entrega cada regla.
  - About: retrato, tres etapas profesionales, formación, idiomas y stack.
  - Contacto.
- `work/alarm-center.html`: problema, **prototipo funcional** (ordenar líneas por impacto o por número de alertas, abrir alertas, gráfico horario, segmento afectado, paradas, marcar como revisada, descartar con deshacer, modo claro y oscuro), cinco decisiones de diseño con su porqué, galería de los módulos originales y exploración en oscuro.
- `work/mobility-platform.html`: mapa interactivo de los 5 productos alrededor de la capa compartida, retos, modelo operativo introducido, flujo de decisión en 6 pasos e impacto.

**Técnica:** HTML, CSS y JavaScript sin dependencias ni build. Accesible por teclado, foco visible, `prefers-reduced-motion` respetado, responsive hasta 360px, `og:image` y favicon.

## 5. Pendiente de tu revisión antes de publicar

1. **Confidencialidad.** Las imágenes originales con calles reales siguen en el historial público de `main` (estaban ya publicadas). Si quieres borrarlas también de ahí, hay que reescribir el historial. Revisa además que el caso plataforma y el del Alarm Center no permitan identificar a tu empresa más de lo que quieras.
2. **Métricas reales.** Si puedes compartir aunque sea una (tiempo de preparación de demos, ciclos de revisión, adopción), el caso plataforma gana muchísima credibilidad.
3. **Casos 3 y 4.** Location intelligence y HMI están como «write-up in progress». Escribirlos o quitarlos.
4. **Idiomas.** La web nueva está en inglés. El selector EN/ES/PT de welcometocarolina se puede portar en una segunda fase.
5. **welcometocarolina.** Recomiendo redirigirlo al portfolio (un `index.html` con meta refresh) para no tener dos identidades públicas.
6. Las fechas de la línea temporal están redondeadas a años.

## Publicación

La propuesta se revisó en la rama `redesign` y se fusionó en `main` el 15 de diciembre de 2026. GitHub Pages publica `main`:

- Portfolio: https://carolinavasconceloscastro.github.io
- Puerta de entrada: https://carolinavasconceloscastro.github.io/welcometocarolina/
