# Mamá Rosa · Carta digital V1
Sitio estático HTML/CSS/JavaScript. No requiere servidor, npm, base de datos ni API de WhatsApp.

## Publicación en GitHub Pages
1. Extrae el ZIP. Crea un repositorio público (por ejemplo, mama-rosa).
2. Sube **el contenido** del ZIP a la raíz de la rama main: index.html, style.css, app.js, data.js, img/ y .nojekyll.
3. En Settings → Pages elige Deploy from a branch → main → /(root) y guarda.
4. Abre el enlace que GitHub Pages muestra cuando termine la publicación.
5. Para probar localmente puedes abrir index.html o servir la carpeta con un servidor HTTP local.

## Edición
- data.js: sedes, números de WhatsApp, precios, categorías, descripciones, imágenes y opciones.
- app.js: lógica del carrito, filtros, envío a WhatsApp y cálculo de envases.
- style.css: paleta y diseño adaptable.
- img/: logo original, imágenes generadas de platos y fotos referenciales de bebidas.

## Reglas y supuestos V1
- Lima 974 974 820 / Chincha 925 846 698.
- Ambos locales comparten la carta y precios recibidos. Cambiar sede conserva carrito previa confirmación.
- En local no hay recargo de envase. Recojo y delivery añaden el envase por unidad de plato, no por pedido.
- Broaster + S/6 por presa si se selecciona una salsa extra; sin salsa queda el precio base.
- Broaster, salchibroaster, mostrito, salchipapas y platos especiales: + S/1 por envase.
- Porciones de alitas y alitas broaster: + S/2; alitas Mamá Rosa + S/1; ronda + S/4.
- Hamburguesas, bebidas y guarniciones: no se aplica envase por no estar indicado en la carta.
- Porciones de alitas: 1 o 2 salsas; ronda: exactamente 4. En alitas Mamá Rosa se admiten 1 o 2 sabores.
- Delivery: precio adicional no incluido, la sede lo confirma por WhatsApp.
- Yape, Plin, efectivo, tarjeta y transferencia son opciones declarativas; no se cobra en la web.
- El carrito se conserva en el navegador. No hay panel administrativo ni almacenamiento remoto.
- Fotos de platos generadas para representar las recetas, no son fotos reales del local. Algunas variantes visualmente similares pueden compartir fotografía.
- Verificar con el restaurante los ingredientes parcialmente tapados por etiquetas verdes, los volúmenes de bebidas, el precio de Pepsi 625 ml (interpretado S/6) y el recargo de alitas broaster (interpretado S/2). La limonada frozen de S/16 se interpretó como 1 L, por simetría con maracuyá.
- Las imágenes de bebidas de marca se tomaron como referencias de resultados de búsqueda. Confirmar presentación exacta y permisos de uso comercial antes de publicación definitiva.

## Referencias de fotos de bebidas
Pepsi: Metro Perú y Shopstar. Agua: Coca-Cola Perú (San Luis). Inca Kola: Finvian, Sumerlabs, Mercaderías Perú y Super Día. Coca-Cola: Sumerlabs, Eco Ahorro y Plaza Multipack. Cervezas: Menú Licorería Bravo y Market Circolo.

## Verificación
Se verificaron sintaxis de JavaScript, 84 productos en 13 categorías, archivos de imagen, números de ambas sedes y casos de cálculo de extras/envases mediante una prueba automatizada. La prueba interactiva en Chromium no pudo ejecutarse porque el navegador local no estaba instalado; se recomienda probar el flujo completo en el enlace de GitHub antes de compartirlo con clientes.
