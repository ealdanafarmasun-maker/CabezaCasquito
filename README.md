# CabezaCasquito

App web para llevar un embarazo entre dos personas, cada una con su móvil, y seguir después con el registro del bebé. Se instala desde el navegador, anda sin conexión y guarda todo en el Google Drive de quien la monta. No usa servidores de pago.

La app está en https://ealdanafarmasun-maker.github.io/CabezaCasquito/ y pide una clave para entrar.

![Seis pantallas de la app: Hoy, Calendario, Lista de compras, Gastos, Peso y Bebé](capturas.webp)

Las capturas llevan datos inventados.

## Índice

- [Qué hace](#qué-hace)
- [Quién ve qué](#quién-ve-qué)
- [Cómo funciona](#cómo-funciona)
- [Privacidad y seguridad](#privacidad-y-seguridad)
- [Archivos](#archivos)
- [Instalación](#instalación)
- [Publicar una versión nueva](#publicar-una-versión-nueva)
- [Problemas frecuentes](#problemas-frecuentes)
- [Límites y pendientes](#límites-y-pendientes)
- [Fuentes médicas](#fuentes-médicas)
- [Créditos y licencias](#créditos-y-licencias)

## Qué hace

La app anota y ordena. No diagnostica, no calcula dosis y no dice si un resultado está bien o mal. Ante una duda médica, manda la matrona, el médico o el pediatra; en una urgencia, el 112. El botón "Cuándo llamar" está arriba en todas las pantallas, con los motivos para ir a urgencias.

De noche usa colores oscuros si el móvil está en modo noche.

### Embarazo

Hoy abre con la semana en curso, la imagen del bebé, los días que faltan y una fruta del mismo tamaño. Con las flechas, o deslizando el dedo, se recorre de la semana 4 a la 40. Debajo se marcan los suplementos y los vasos de agua: cinco de 400 ml. La lista de suplementos, el agua y las vacunas tienen su pantalla, las tres juntas.

Las semanas y la fecha de parto se corrigen con lo que diga cada consulta. Vale el dato más reciente, y con él se recalculan las fechas de los controles.

El calendario muestra el mes con un dibujo por cada cosa: citas, pesos, vacunas, notas, fotos y el día en que empieza cada semana. Los controles que tocan y todavía no tienen cita salen en color claro. Las citas pueden pasar solas a Google Calendar, con aviso ese día a las 8:00 o a la hora que se elija.

Peso y evolución dibuja el peso de la madre con el aumento recomendado según su peso y altura previos. Aparte, con las mismas semanas, va el peso habitual del bebé, y se le puede sumar lo que estime cada ecografía.

El contador de contracciones es un botón para empezar y terminar. Da la duración media y cada cuánto vienen en la última hora, y lo ven los dos móviles.

Los suplementos y medicamentos se eligen por botones, con la dosis y la marca que se venden en España. Avisa si algo se repite, por ejemplo yodo suelto y un multivitamínico con yodo.

"¿Puede comerlo?" es un buscador de alimentos con lo que hay que evitar y por qué.

### Para la consulta

La ficha sigue los apartados de las cartillas de embarazo: antecedentes, análisis por trimestre, cribado, ecografías y controles. Después del parto sigue con las revisiones del bebé hasta los 18 meses. Arriba sale la próxima cita con qué llevar, qué falta anotar y las preguntas pendientes.

El informe junta lo que se marque y lo convierte en un PDF para enviar o guardar. Se arma en el propio móvil.

Vacunas lista las del embarazo y las del bebé con su fecha, según el calendario común de España de 2026.

### Bebé

Registro de sueño, tomas, pañales, medicinas, leche extraída, baño, temperatura y comida. El sueño y el pecho tienen cronómetro: sigue corriendo con la app cerrada y lo puede parar cualquiera de los dos. Recuerda qué pecho fue el último y cuánto hace de la última medicina.

Hay resumen del día, barras de los últimos siete días y curvas de peso y talla de la OMS de 0 a 24 meses. La pestaña Bebé aparece en la barra de abajo desde la semana 36.

### Compras y gastos

La lista de compras va en tarjetas por categoría, con foto, precio y enlace. "Traer de Amazon" suma una lista entera copiando y pegando la página; si se repite, agrega solo lo nuevo. Lo que se marca como comprado pasa a Gastos con fecha y quién lo pagó.

Gastos muestra el total, el presupuesto, las categorías, los meses, quién pagó y cuánto falta comprar.

### Notas, tareas y cosas para después

- Diario: solo para escribir, con fecha y autor. No sale en el informe ni lo recibe nadie más que los padres.
- Tareas: por trimestre, más los trámites de España al nacer.
- Guardado: preguntas para la consulta, enlaces con el nombre del video, ideas, precios, medicación, visitas, fotos y videos de hasta 35 MB. Las notas llevan una de hasta seis categorías, que se cambian desde la app; las marcadas como Consulta entran en el informe. Cualquiera puede volver a salir en Hoy. El título de YouTube y TikTok sale solo; el de Instagram se escribe, porque no lo da.
- Algo que vi: guarda un enlace de Instagram o de cualquier web y lo muestra en Hoy desde el día siguiente, hasta que se pasa a Compras, se deja para más adelante o se descarta.

Borrar tiene Deshacer durante 8 segundos. El historial conserva lo borrado y los cambios, con el valor de antes y el de después, y permite restaurarlos.

## Quién ve qué

Cada persona entra con una clave propia, sin cuenta de Google. El límite lo aplica el script que está en Drive: lo que alguien no puede ver, no le llega al móvil.

| | Mamá | Papá | Matrona o pediatra | Familia |
|---|---|---|---|---|
| Semanas e imagen del bebé | Sí | Sí | Sí | Sí |
| Citas | Edita | Edita | Con resultados | Día y hora, si se le marca |
| Suplementos, pesos, vacunas y registro del bebé | Edita | Edita | Ve | Si se le marca |
| Ficha para la consulta | Edita | Edita | Ve | No |
| Diario | Edita | Edita | No | No |
| Notas de Guardado | Edita | Edita | Las de categorías marcadas como Consulta | Todas, si se le marca |
| Compras | Edita | Edita | No | Sin precios ni enlaces, si se le marca |
| Gastos, tareas, fotos y lo demás de Guardado | Edita | Edita | No | No |
| Proponer cambios | | | Sí | No |
| Usuarios, claves e historial | No | Sí | No | No |

La matrona y la pediatra tienen su propia pantalla en cinco apartados: Consulta, Ficha, Salud, Citas y Proponer. No cambian nada directamente. Proponen un suplemento, una cita, las semanas, datos de la ficha o un comentario, y los padres aceptan o rechazan. Caben 20 personas además de los padres.

## Cómo funciona

```mermaid
flowchart LR
  A[Móvil de Mamá] <--> S
  B[Móvil de Papá] <--> S
  C[Matrona, pediatra, familia] <--> S
  G[GitHub Pages<br>solo la app] -.-> A & B & C
  S[Script de Google<br>Apps Script] <--> H[(Hoja de cálculo)]
  S <--> D[(Carpeta de Drive<br>fotos y videos)]
  S -.-> K[Google Calendar<br>opcional]
```

GitHub Pages sirve la app y nada más. Los datos están en una hoja de cálculo del Drive de quien la instala, y las fotos y los videos en una carpeta al lado. En medio hay un script de Google Apps Script que comprueba la clave, lee y escribe.

La app es HTML, CSS y JavaScript sin dependencias ni compilación. `index.html` se edita directamente.

### Sincronización

Cada cambio se guarda por separado y toca solo sus campos, así que un móvil no pisa lo que hizo el otro. Con la app a la vista pregunta cada 5 segundos si hay algo nuevo. Si nadie la toca en 2 minutos pasa a cada 20, y oculta no pregunta.

Lo que se anota sin red queda en una cola en el móvil (IndexedDB) y sube al volver la conexión. Si una respuesta se pierde, el móvil repite el envío y el script salta lo que ya había aplicado.

### La llamada al script y CORS

Apps Script no contesta a las peticiones `OPTIONS` que el navegador manda antes de algunas llamadas a otro dominio. Por eso la app hace un `POST` con texto y sin cabeceras propias, que no necesita ese permiso previo:

```js
const res = await fetch(window.API_URL, {
  method: "POST",
  body: JSON.stringify({ clave, op: "sync", ...datos })
});
```

Agregar `Content-Type: application/json` rompe la conexión. El script lee el cuerpo con `JSON.parse(e.postData.contents)` y contesta siempre un JSON con `ok: true` u `ok: false` y el motivo.

| Operación | Para qué | Quién |
|---|---|---|
| `sync` | Subir cambios y recibir los de otros | Padres |
| `subir`, `ver` | Guardar una foto o un video, y ver la copia liviana | Padres |
| `laminas` | Traer las láminas guardadas en Drive | Padres |
| `historial`, `usuarios`, `claves`, `calendario`, `laminas-subir` | Administración | Papá |
| `seguimiento` | Ver lo permitido | Matrona, pediatra y familia |
| `proponer` | Dejar una propuesta | Matrona y pediatra |

### Sin conexión

`sw.js` guarda una copia de la app en el móvil. Con red usa siempre la versión publicada; sin red, la copia. Cada versión nueva borra las anteriores.

## Privacidad y seguridad

Este repositorio es público. No tiene nombres, fechas, datos médicos ni claves, y no deben subirse nunca.

La dirección del script que va en `config.js` puede verse: sin una clave válida no devuelve ningún dato. Las claves las genera el script, tienen 24 caracteres y quedan guardadas en sus propiedades y en el móvil de cada uno.

El enlace para entrar lleva la clave después de `#`, una parte que el navegador no envía al servidor. Quien tenga ese enlace entra, así que conviene mandarlo solo a su dueño. Si se pierde un móvil o un enlace, en Usuarios se da una clave nueva y la vieja deja de servir.

Las fotos de productos en Compras se cargan desde la web de cada tienda, que ve esa visita como cualquier otra. La app no lleva analítica ni publicidad.

Para poner el título de un video, el móvil le manda ese enlace a YouTube o a TikTok, sin la clave ni ningún otro dato de la app.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La app entera: pantallas, estilos y código |
| `config.js` | La dirección del script de Google |
| `imagenes.js` | Imágenes del bebé y de las frutas por semana, con autor y licencia |
| `sw.js` | Copia para usarla sin conexión |
| `manifest.webmanifest` | Nombre, icono y recepción de lo compartido en Android |
| `bebe.webp`, `dibujos.webp`, `ramas.webp` | Dibujos de la app |
| `letras-dmsans.woff2` | Letra DM Sans |
| `icono-192.png`, `icono-512.png` | Iconos de la pantalla de inicio |
| `capturas.webp` | La imagen de este README |

No están publicados `Codigo.gs` (el script), `Calendario.gs` (los avisos, opcional), los datos iniciales ni las láminas. Con lo que hay aquí la app se abre, pero sin el script no se puede entrar.

## Instalación

Hace falta una cuenta personal de Google, una de GitHub y el archivo `Codigo.gs`. Mejor desde un ordenador. Con varias cuentas de Google abiertas, conviene una ventana de incógnito con esa sola.

### 1. El script

1. En [script.google.com](https://script.google.com), crear un proyecto, borrar lo que trae y pegar `Codigo.gs`.
2. Elegir la función `instalar` y pulsar Ejecutar. Google avisa que no verificó la app: Configuración avanzada, Ir al proyecto, Permitir. Pide permiso para Drive y Sheets.
3. Copiar la clave que sale en el registro de ejecución. En Drive aparece la carpeta "Embarazo - App".
4. Implementar, Nueva implementación, Aplicación web. Ejecutar como: yo. Acceso: cualquier usuario.
5. Copiar la dirección con el botón de esa ventana. Empieza por `https://script.google.com/` y termina en `/exec`.

### 2. La app

1. Pegar esa dirección en `config.js`:

   ```js
   window.API_URL = "https://script.google.com/macros/s/.../exec";
   ```

2. Subir los archivos de este repositorio a uno propio, en la raíz.
3. En Settings, Pages, elegir la rama `main` y la carpeta `/ (root)`. La app tarda unos minutos en aparecer.

### 3. Los datos iniciales

La primera vez, la app pide un archivo `datos-iniciales.json`. Alcanza con las fechas; `appointments`, `shopping`, `tasks`, `notes` y `supp` son listas opcionales. Ejemplo con fechas inventadas:

```json
{
  "config": {
    "rev": 4,
    "fum": "2029-12-22",
    "fumReal": "2029-12-22",
    "fpp": "2030-09-28",
    "termino": "2030-09-07",
    "ciclo": 28
  }
}
```

`fumReal` es el primer día de la última regla. `fum` es la fecha desde la que se cuentan las semanas: la misma con ciclos de 28 días, y corregida si son más cortos o más largos. `fpp` es la fecha de parto y `termino`, el día en que se cumplen 37 semanas.

### 4. Los móviles

En Android, abrir la dirección en Chrome y elegir Añadir a pantalla de inicio. En iPhone, abrirla en Safari, Compartir, Añadir a pantalla de inicio, y entrar recién desde el icono: Safari y el icono guardan los datos por separado.

Después, desde el móvil de Papá, en el círculo de arriba, Usuarios: crear las dos claves y, cuando los dos hayan entrado con la suya, cerrar la común. En la misma pantalla se agrega a la matrona, la pediatra o la familia.

### 5. Avisos en Google Calendar (opcional)

1. En el mismo proyecto del script, agregar un archivo llamado `Calendario` y pegar `Calendario.gs`.
2. Ejecutar `activarCalendario` y aceptar el permiso. Tiene que ser antes del paso siguiente: si se implementa sin aceptarlo, los móviles se quedan sin conexión.
3. Implementar, Gestionar implementaciones, el lápiz, Versión nueva.
4. En la app: el círculo, Ajustes, Avisos de las citas, Crear el calendario.
5. En Google Calendar, compartir el calendario "Citas" con la otra persona.

Los cambios van de la app a Google. Lo que se toque en Google Calendar no vuelve.

## Publicar una versión nueva

1. Subir el número de `CACHE` en `sw.js`, por ejemplo de `embarazo-v23` a `embarazo-v24`.
2. Si hay un archivo nuevo que la app usa, sumarlo a la lista `FILES` de `sw.js`.
3. Subir todos los archivos cambiados en la misma tanda. Si falta uno de la lista, la app no se guarda para usarla sin conexión.
4. A los pocos minutos, cerrar y abrir la app en los móviles.

`README.md` y `capturas.webp` no van en esa lista.

Si cambia el script, hay que editar la implementación que existe y ponerle versión nueva. "Nueva implementación" da otra dirección y deja a los móviles apuntando a la vieja.

## Problemas frecuentes

| Qué pasa | Qué hacer |
|---|---|
| "Falta pegar en config.js la dirección del .gs" | `config.js` está vacío: pegar la dirección que termina en `/exec` |
| La dirección es de `script.googleusercontent.com` | Es la que queda en la barra del navegador y no sirve. La buena está en Implementar, Gestionar implementaciones |
| "Drive no responde" en todos los móviles después de tocar el script | Suele ser un permiso sin aceptar. Si se agregó `Calendario`, borrar ese archivo e implementar otra versión |
| "Pendiente de subir" | No hay red. Los cambios están en el móvil y suben solos |
| Se ve la versión anterior | Cerrar la app del todo y abrirla otra vez. Si sigue, comprobar que se subió `sw.js` con el número nuevo |
| La app no sale en Compartir de Android | Borrar el icono de la pantalla de inicio y agregarlo de nuevo |
| Se perdieron todas las claves | Ejecutar `instalar` en el script: las muestra en el registro y no cambia nada más |

## Límites y pendientes

- La v23 se probó en Chrome con tamaño de móvil y con los servicios de Google imitados. Falta comprobarla en un iPhone y en un Android reales.
- En iPhone no se puede compartir hacia la app: hay que copiar el enlace y pegarlo. El informe se envía, pero no se descarga.
- Amazon no deja leer ni cambiar una lista desde otra app. La lista se trae a mano y lo que se marca aquí no cambia nada allá.
- Instagram no entrega la foto ni el nombre de lo que se guarda: hay que escribirlos o agregar una captura.
- Los únicos avisos con la app cerrada son los de las citas, por Google Calendar.
- El calendario de vacunas es el de 2026. Habrá que revisarlo cuando cambie.

En estudio, sin fecha ni decisión tomada: contar los movimientos del bebé, anotar desde Siri o los accesos directos de Android, un acceso para quien lo cuide, seguimiento de la madre después del parto, plan de parto, permisos laborales, reserva de leche, lista de nombres y primeros alimentos.

## Fuentes médicas

La lista completa, con los enlaces, está en la pantalla Fuentes de la app.

- Tamaño del bebé y frutas: [guía semanal del NHS](https://www.nhs.uk/best-start-in-life/pregnancy/week-by-week-guide-to-pregnancy/).
- Peso del bebé en el embarazo: [curvas de la OMS, 2017](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1002220).
- Peso y talla desde que nace: [patrones de la OMS](https://www.who.int/tools/child-growth-standards/standards).
- Aumento de peso de la madre: [Institute of Medicine, 2009](https://www.nationalacademies.org/read/12584/chapter/2).
- Medicamentos: [CIMA, de la AEMPS](https://cima.aemps.es/cima/publico/home.html), consultado en diciembre de 2026. Los complementos, de la web de cada marca; los de Femibion 2, de una farmacia.
- Suplementos recomendados: [guía del Ministerio de Sanidad, 2014](https://portal.guiasalud.es/egpc/embarazo-recomendaciones/).
- Alimentos: AESAN, [embarazo, 2020](https://www.comunidad.madrid/sites/default/files/doc/sanidad/alim/folleto_aesan_embarazadas_2020.pdf) y [listeriosis, 2025](https://www.aesan.gob.es/dam/jcr:88348d48-2e3b-4756-b6b4-837a6da02d6c/250917_Listeriosis.pdf). El tope de cafeína y las infusiones no salen de esos folletos.
- Vacunas: calendario común del Consejo Interterritorial, 2026.
- Cuándo ir al hospital: Junta de Castilla y León, Osakidetza y Sergas.
- Ficha para la consulta: cartillas de Andalucía y Cantabria, SEGO, Documento de Salud Infantil de Madrid y PrevInfad.

## Créditos y licencias

El código y los dibujos en acuarela no tienen licencia de uso libre: se pueden mirar, pero no hay permiso para copiarlos ni redistribuirlos. Lo que sigue es de otros autores y tiene su propia licencia.

La letra es [DM Sans](https://github.com/googlefonts/dm-fonts), con licencia SIL Open Font License 1.1.

### Imágenes del bebé

Sin modificar. La imagen de la semana 5 su autor la llama semana 3, porque cuenta desde la fecundación.

| Imagen | Autor | Licencia |
|---|---|---|
| Semana 5 | [MedicalGraphics](https://www.medicalgraphics.de/en/product/embryo-3rd-week-white/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |
| Semana 6 | [MedicalGraphics](https://www.medicalgraphics.de/en/product/embryo-6th-week-white/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |
| Semana 7 | [MedicalGraphics](https://www.medicalgraphics.de/en/product/embryo-7th-week-white/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |
| Semana 8 | [MedicalGraphics](https://www.medicalgraphics.de/en/product/embryo-8th-week-white/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |
| Semana 10 | [MedicalGraphics](https://www.medicalgraphics.de/en/product/fetus-10th-week-white/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |
| Semana 12 | [MedicalGraphics](https://www.medicalgraphics.de/en/product/fetus-12th-week-white/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |
| Semana 20 | [3DPregnancy.com, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Color20_weeks_pregnant.jpg) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| Último mes (36 a 40) | [MedicalGraphics](https://www.medicalgraphics.de/en/product/fetus-side-below/) | [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/) |

### Fotos de las frutas

Recortadas.

<details>
<summary>Ver las 37 fotos</summary>

| Fruta | Autor | Licencia |
|---|---|---|
| Semilla de amapola (semana 4) | [Odedr](https://commons.wikimedia.org/wiki/File:Poppy_seeds.jpg) | Dominio público |
| Semilla de sésamo (semana 5) | [Sanjay ach](https://commons.wikimedia.org/wiki/File:Sa_white_sesame_seeds.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Guisante (semana 6) | [Renee Comet, NCI](https://commons.wikimedia.org/wiki/File:NCI_peas_in_pod.jpg) | Dominio público |
| Uva (semana 7) | [Paolo Neo](https://commons.wikimedia.org/wiki/File:Green_grape_fruit.jpg) | Dominio público |
| Frambuesa (semana 8) | [Ivar Leidus](https://commons.wikimedia.org/wiki/File:Raspberries_%28Rubus_idaeus%29.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Fresa (semana 9) | [Ivar Leidus](https://commons.wikimedia.org/wiki/File:Garden_strawberry_%28Fragaria_%C3%97_ananassa%29_single2.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Albaricoque pequeño (semana 10) | [MatthiasKabel](https://commons.wikimedia.org/wiki/File:Apricots_one_open.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Higo (semana 11) | [David0811](https://commons.wikimedia.org/wiki/File:Fig_halves.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Ciruela (semana 12) | [Ivar Leidus](https://commons.wikimedia.org/wiki/File:Plums_African_Rose_-_whole%2C_halved_and_slice.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Melocotón (semana 13) | [Evan-Amos](https://commons.wikimedia.org/wiki/File:White-Peaches-Bunch.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Kiwi (semana 14) | [Luc Viatour](https://commons.wikimedia.org/wiki/File:Kiwi_%28Actinidia_chinensis%29_1_Luc_Viatour.jpg) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| Manzana (semana 15) | [Abhijit Tembhekar](https://commons.wikimedia.org/wiki/File:Red_Apple.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Aguacate (semana 16) | [Ivar Leidus](https://commons.wikimedia.org/wiki/File:Avocado_Hass_-_single_and_halved.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Granada (semana 17) | [Rhododendrites](https://commons.wikimedia.org/wiki/File:Pomegranate_on_white.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Pimiento (semana 18) | [Sharunas Jurevic](https://commons.wikimedia.org/wiki/File:Red_Bell_Pepper_%285571468261%29.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Tomate grande (semana 19) | [Steffen Bauer SaatPilot](https://commons.wikimedia.org/wiki/File:Solanum_lycopersicum_%27Ikarus%27_%28tomato%29%2C_fruit_%28SaatPilot%29.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Plátano (semana 20) | [Evan-Amos](https://commons.wikimedia.org/wiki/File:Banana-Single.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Zanahoria (semana 21) | [Evan-Amos](https://commons.wikimedia.org/wiki/File:Vegetable-Carrot-Bundle-wStalks.jpg) | Dominio público |
| Boniato (semana 22) | [Llez](https://commons.wikimedia.org/wiki/File:Ipomoea_batatas_006.JPG) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Mango grande (semana 23) | [Ivar Leidus](https://commons.wikimedia.org/wiki/File:Mango_-_single.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Mazorca de maíz (semana 24) | [Dalia fathallah](https://commons.wikimedia.org/wiki/File:Yellow_corn.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Calabacín (semana 25) | [Evan-Amos](https://commons.wikimedia.org/wiki/File:Zucchini-Whole.jpg) | Dominio público |
| Pepino (semana 26) | [WiseMan42](https://commons.wikimedia.org/wiki/File:Cucumber_from_Denmark.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Coliflor (semana 27) | [Coyau](https://commons.wikimedia.org/wiki/File:Chou-fleur_02.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Berenjena (semana 28) | [Horst Frank](https://commons.wikimedia.org/wiki/File:Aubergine.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Calabaza cacahuete (semana 29) | [Geo Lightspeed7](https://commons.wikimedia.org/wiki/File:Butternut_Squash.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Repollo (semana 30) | [Coyau](https://commons.wikimedia.org/wiki/File:Chou_cabus_blanc_01.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Coco (semana 31) | [Filo gèn'](https://commons.wikimedia.org/wiki/File:Coconut_on_white_background.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Apio (semana 32) | [Renee Comet, NCI](https://commons.wikimedia.org/wiki/File:Celery_%281%29.jpg) | Dominio público |
| Piña (semana 33) | [Julien Pianetti](https://commons.wikimedia.org/wiki/File:Pineapple_on_white_table.jpg) | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Melón cantalupo (semana 34) | [Renee Comet, NCI](https://commons.wikimedia.org/wiki/File:Cantaloupe.jpg) | Dominio público |
| Melón (semana 35) | [Yotoen](https://commons.wikimedia.org/wiki/File:Honeydew.jpg) | Dominio público |
| Lechuga romana (semana 36) | [Rainer Zenz](https://commons.wikimedia.org/wiki/File:Romaine_lettuce.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Puerro (semana 37) | [Amada44](https://commons.wikimedia.org/wiki/File:Leek_on_white_background_-_0947.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Ruibarbo (semana 38) | [Kellen](https://commons.wikimedia.org/wiki/File:01-rhubarb_stalks.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Sandía pequeña (semana 39) | [Fred Hsu](https://commons.wikimedia.org/wiki/File:Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Calabaza (semana 40) | [Nino Barbieri](https://commons.wikimedia.org/wiki/File:Cucurbita_maxima_02_-_Orange.jpg) | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) |

</details>
