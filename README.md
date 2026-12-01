# Ruta Bàsic 1 🚇

![Ruta Bàsic 1](og.png)

**Practica catalán (A2) con una ruta de metro.**

Ruta Bàsic 1 es una app web de estudio para el curso de catalán *Bàsic 1* del CPNL (libro *Som-hi! Bàsic 1*). Cada tema del curso es una estación de una línea de metro: avanzas estación a estación con ejercicios, verbos y simulacros de examen.

> Hecha por un alumno, a partir de sus propios apuntes y con ayuda de la IA.
> *Apunts + paciència + IA = una ruta cap a l'examen.*
> No es material oficial del CPNL.

## Qué incluye

- **Mapa:** la ruta del curso en forma de línea de metro, con el progreso por estación.
- **Ejercicios por tema:** escribir, elegir opción y completar frases.
- **Verbos:** 31 verbos regulares e irregulares. Muestra las conjugaciones por persona (jo, tu, ell/ella, nosaltres, vosaltres, ells/elles) y pide completar tablas, elegir pronombre y escribir formas.
- **Oral:** respuestas modelo para preparar la parte oral y un texto de presentación editable.
- **Examen:** simulacros para practicar.
- **Errores:** repaso de lo que has fallado.
- **Personalizada:** la pantalla de bienvenida pregunta tu nombre y adapta los ejemplos, incluido el artículo personal catalán (*el Joan*, *la Marta*, *l'Anna*).

El progreso y el nombre se guardan solo en el navegador (`localStorage`). No hay cuentas ni servidor.

## Tecnología

Sitio estático, sin build ni dependencias:

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura, metadatos, favicon e imagen para compartir |
| `style.css` | Estilos (modo claro/oscuro, móvil) |
| `app.js` | Lógica, rutas y vistas |
| `data.js` | Temas, ejercicios y textos orales |
| `verbs.js` | Datos de los 31 verbos |
| `rutina.js` | Datos de Hores y Rutina (verbos, estaciones del día, frecuencias) |

Fuentes: Big Shoulders Display y Atkinson Hyperlegible (Google Fonts).

## Usarlo en local

```bash
git clone https://github.com/erasmogarcia84/ruta-basic-1.git
cd ruta-basic-1
npx serve .
```

Luego abre la dirección que indique la terminal.

## Desplegar en Vercel

```bash
npx vercel --prod
```

Si el dominio asignado no es `ruta-basic-1.vercel.app`, cambia las etiquetas `og:image` y `twitter:image` de `index.html` para que la vista previa al compartir funcione.

## Rutas

`#mapa` · `#hores` · `#rutina` · `#verbs` · `#oral` · `#examen` · `#errors` · `#pla` · `#t-<tema>`

## Privacidad

Los datos personales de ejemplo (calle, edad…) son genéricos y editables. Todo lo que escribes se queda en tu navegador.

## Autor

Hecho por [Erasmo García González](https://github.com/erasmogarcia84), alumno de catalán en el CPNL.
