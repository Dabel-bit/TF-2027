# TransformaFit: guía de diseño web

Lee este documento antes de crear o modificar cualquier interfaz del sitio. Si una petición contradice estas reglas, avisa antes de implementarla. No inventes lo que figura en "Pendientes": pregunta.

## 1. Marca

- **Qué es:** home gym con entrenamiento funcional grupal. En Instagram se presenta como espacio para adultos, disidencias y mujeres.
- **Look buscado:** actualizado, fresco y desafiante, con calidez e identidad de comunidad.
- **Idioma:** español de Chile (`lang="es-CL"`).
- **Instagram:** [@_transforma_.fit](https://www.instagram.com/_transforma_.fit/)

El riesgo principal de esta paleta es que se sienta fría o genérica. La calidez debe venir de las fotos, los textos y las secciones claras.

## 2. Colores (paleta "Voltaje")

```css
:root {
  --color-morado: #3A1A5E;
  --color-grafito: #141316;
  --color-lima: #C9F24D;
  --color-lavanda: #B79AE0;
  --color-hueso: #F5F2EC;
}
```

| Color | Uso |
|---|---|
| Grafito | Fondo de portada, entrenamiento y pie de página. Texto sobre hueso y sobre lima |
| Morado | Bloques grandes de sección. Títulos, enlaces y botones sobre hueso |
| Lima | Acento: botón principal y palabras clave, solo sobre fondos oscuros |
| Lavanda | Texto secundario y detalles sobre fondos oscuros |
| Hueso | Fondo de secciones de comunidad. Texto sobre fondos oscuros |

**Proporción aproximada:** 60% grafito y hueso, 30% morado, 10% acento.

### Combinaciones de texto y fondo

| Texto | Fondo | Contraste | ¿Se permite? |
|---|---|---|---|
| Hueso | Grafito | 16,6:1 | Sí |
| Hueso | Morado | 12,6:1 | Sí |
| Lima | Grafito | 14,4:1 | Sí |
| Lima | Morado | 10,9:1 | Sí |
| Lavanda | Grafito | 7,7:1 | Sí |
| Lavanda | Morado | 5,8:1 | Sí |
| Grafito | Hueso | 16,6:1 | Sí |
| Morado | Hueso | 12,6:1 | Sí |
| Grafito | Lima | 14,4:1 | Sí |
| Morado | Grafito (o al revés) | 1,3:1 | **No** |
| Lima | Hueso (o al revés) | 1,2:1 | **No** |
| Lavanda | Hueso | 2,2:1 | **No** |

Morado y grafito casi no se distinguen entre sí. Si dos bloques de esos colores quedan juntos, sepáralos con una foto, una sección hueso o una línea lavanda.

## 3. Tipografía

| Rol | Fuente | Uso |
|---|---|---|
| Titulares | Abolition Regular | Titulares cortos, cifras y frases de impacto, desde 32 px |
| Todo lo demás | Figtree (400, 500 y 700) | Párrafos, menús, botones, formularios y subtítulos pequeños |

```css
:root {
  --font-titular: "abolition", "Big Shoulders Display", Impact, sans-serif;
  --font-texto: "Figtree", system-ui, sans-serif;
}
```

- Abolition solo tiene mayúsculas. No la uses en párrafos, menús largos ni formularios.
- Escribe los titulares en el HTML con mayúsculas y minúsculas normales, y aplica `text-transform: uppercase` en CSS.
- Usa un solo peso de Abolition. Evita la negrita simulada con `font-weight: 400` y `font-synthesis: none`.
- Texto de párrafo: mínimo 16 px, interlineado cercano a 1,6 y líneas de hasta unos 70 caracteres.
- Titulares: interlineado cercano a 1. Comprueba que las tildes en mayúscula no choquen con la línea superior.

### Licencia y carga

- Con Creative Cloud, Abolition se carga desde Adobe Fonts mediante un Web Project. Confirma ahí el nombre exacto de `font-family`.
- **No descargues ni incluyas archivos de Abolition en el repositorio.** Alojarla en un servidor propio requiere una licencia aparte de Fort Foundry.
- Mientras no exista el Web Project, usa Big Shoulders Display, que es gratuita, con peso 800.
- Antes de publicar, prueba en Abolition: `ÑUÑOA, ENERGÍA, ¿LISTO? ¡VAMOS!`. Si falta algún carácter, usa Big Shoulders Display en todos los titulares.

## 4. Logo

El logo actual es un monograma "TF" negro, grueso e inclinado, con la palabra "TRANSFORMAFIT" debajo, en letras pequeñas y muy espaciadas.

- **Sobre hueso:** versión en grafito.
- **Sobre grafito o morado:** versión en hueso. El negro original no se distingue sobre fondos oscuros.
- **Tamaños pequeños** (menú móvil, favicon): solo el monograma "TF", porque la palabra deja de leerse.
- No lo redibujes, deformes ni imites con una fuente. Usa el archivo original, idealmente SVG.
- La inclinación y los cortes del monograma pueden inspirar detalles gráficos, como divisores o recortes de foto. Úsalos con moderación.

## 5. Composición

- Alterna secciones oscuras y claras:
  - **Oscuras (grafito o morado):** entrenamiento, desafío y llamados a la acción.
  - **Hueso:** comunidad, historias y equipo.
- Muestra un solo botón principal por sección.
- Diseña primero para móvil.

### Botones

| Tipo | Sobre fondo oscuro | Sobre hueso |
|---|---|---|
| Principal | Fondo lima, texto grafito | Fondo morado, texto hueso |
| Secundario | Borde y texto hueso | Borde y texto morado |

## 6. Fotos y textos

- Usa fotos reales de quienes entrenan y del espacio, con luz cálida y personas diversas. Prioriza el grupo, el apoyo y el esfuerzo por sobre los cuerpos "perfectos".
- Evita fotos de stock y comparaciones de "antes y después".
- Tono cercano y directo: desafía sin intimidar ni avergonzar.
- Usa lenguaje inclusivo y natural, por ejemplo "quienes entrenan aquí".
- Ejemplo de tono: "Entrena fuerte. Nunca solo." es una frase provisional. Como usa masculino, una opción más inclusiva es "Entrena fuerte. Entrena en comunidad."
- No inventes testimonios, precios, horarios ni cifras. Usa marcadores visibles, como `[PRECIO]`.

## 7. Accesibilidad

- Contraste mínimo de 4,5:1 en texto. Sobre fotos, agrega una capa grafito que lo asegure.
- Foco de teclado visible: lima sobre fondos oscuros, morado sobre hueso.
- Áreas táctiles de al menos 44 × 44 px.
- No comuniques información solo con color.
- Respeta `prefers-reduced-motion`.
- Agrega texto alternativo a las fotos que aportan información.

## 8. Pendientes

- [ ] Archivo original del logo, idealmente SVG
- [ ] Web Project de Adobe Fonts, o decisión de usar Big Shoulders Display
- [ ] Prueba de caracteres en español con Abolition
- [ ] Fotos propias y autorización de quienes aparecen
- [ ] Páginas y secciones del sitio
- [ ] Tecnología y alojamiento
- [ ] Titular definitivo de la portada
- [ ] Colores para errores y confirmaciones en formularios
