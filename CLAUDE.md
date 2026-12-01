# Ruta Bàsic 1

App de estudio de catalán (CPNL, Bàsic 1 / A2, libro "Som-hi! Bàsic 1"), hecha por Erasmo García González (alumno) con sus apuntes y ayuda de la IA. Interfaz en español, contenido en catalán. Se comparte con amigos vía Vercel.

## Stack
- Sitio estático sin build: index.html, style.css, app.js (IIFE), data.js (temas, ORAL, PRES_DEFAULT), verbs.js (PRON, VGROUPS, VERBS: 31 verbos), rutina.js (window.RUT: verbos, estaciones, frecuencias, huecos de horas).
- Fuentes: Big Shoulders Display + Atkinson Hyperlegible (Google Fonts).
- vercel.json {"cleanUrls": true}. Proyecto Vercel `ruta-basic-1` (team erasmogarcia84s-projects), sin desplegar aún: `npx vercel --prod`.
- Artifact en Claude: https://claude.ai/artifact/3W3w3dXmYE6B3MtQcJjAFn

## Rutas (hash)
#mapa, #hores, #rutina, #verbs, #oral, #examen, #errors, #pla, #t-<topicId>

## Estado (localStorage)
- `ruta-basic1-v1`: progreso.
- `ruta-basic1-nom`: {"n":"Nombre","g":"m|f"}. sessionStorage `ruta-skip`='1' salta el splash una vez.
- Nombre: en data.js los textos usan `{nom}` y `{art}`; app.js los sustituye con walk()/pers(). Artículo personal catalán: l' ante vocal/h, si no el/la según g. guessG: acaba en a/à → f; consonante u o → m; otro (p. ej. -e) → pregunta.

## Verbos
Tipos de pregunta: type, mc, who, table. checkVerb quita pronombre inicial y usa checkType (0,5 si falta acento). Ids "vb:..." quedan fuera de Errores.

## Reglas
- No incluir datos personales reales (calle, edad, familiares) en el código público.
- og:image / twitter:image apuntan a https://ruta-basic-1.vercel.app/og.png: ajustar si Vercel asigna otro dominio.
- Probado con Playwright; verificar en móvil (≤520px) y modo oscuro tras cambios de UI.

## Hores y Rutina
- Hores: horaCore/horaFull/horaAlts en app.js (sistema de quarts catalán: 3:15 = un quart de quatre; d'una/d'onze; menys). Momentos del día en PARTS. Ejercicios: read/write/part/cloze (kind 'prac', ids hz:*).
- Rutina: estaciones en RUT.stations; stParts() construye frase = [connector] + frecuencia + verbo + complemento + hora. Taller: rubric() cuenta horas, momentos, frecuencia, verbos, reflexivo y connectors; no corrige gramática.
- Pla ya no está en la barra de pestañas (se llega desde el Mapa).
