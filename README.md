# Linear Solver Pro

Software web local para resolver ejercicios de Programación Lineal usando el Método Simplex Tabular.

## 1. Características

El programa permite:

- Ingresar cantidad de variables de decisión.
- Ingresar cantidad de restricciones.
- Elegir maximización o minimización.
- Ingresar coeficientes de la función objetivo.
- Ingresar coeficientes de restricciones.
- Construir automáticamente el tableau simplex.
- Agregar variables de holgura.
- Resolver usando Método Simplex Tabular.
- Mostrar iteraciones paso a paso.
- Mostrar tablas simplex dinámicamente.
- Mostrar solución óptima.
- Mostrar valor de `Z`.
- Mostrar valores de variables básicas y no básicas.
- Detectar problemas no acotados.
- Interfaz moderna y responsive.

## 2. Estructura del proyecto

```text
linear_solver_pro/
│
├── index.html
├── styles.css
├── app.js
├── simplex.js
└── README.md
```

### Descripción de archivos

- `index.html`: estructura principal de la interfaz.
- `styles.css`: diseño visual del sistema.
- `app.js`: manejo de interfaz, generación dinámica y renderizado.
- `simplex.js`: algoritmo matemático del Método Simplex.
- `README.md`: instrucciones de instalación, ejecución y uso.

## 3. Instalación

No requiere instalación de frameworks ni dependencias externas.

Solo necesitas un navegador moderno como:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

## 4. Ejecución rápida

### Opción 1: abrir directamente

1. Descarga o copia la carpeta del proyecto.
2. Abre el archivo `index.html` con doble clic.
3. El sistema se abrirá automáticamente en el navegador.

## 5. Ejecución recomendada con Visual Studio Code

### Paso 1: instalar Visual Studio Code

Descarga e instala Visual Studio Code.

### Paso 2: instalar la extensión Live Server

1. Abre Visual Studio Code.
2. Ve a extensiones.
3. Busca `Live Server`.
4. Instala la extensión.

### Paso 3: abrir el proyecto

1. Abre la carpeta `linear_solver_pro` en Visual Studio Code.
2. Haz clic derecho sobre `index.html`.
3. Selecciona `Open with Live Server`.

El sistema se abrirá automáticamente en el navegador.

## 6. Ejecución con Node.js

Si tienes Node.js instalado, también puedes levantar un servidor local.

Desde la carpeta del proyecto ejecuta:

```bash
npx serve
```

O también:

```bash
npx http-server
```

Luego abre la dirección que aparezca en la terminal, por ejemplo:

```text
http://localhost:3000
```

## 7. Cómo usar el programa

1. Ingresa el número de variables de decisión.
2. Ingresa el número de restricciones.
3. Selecciona si el problema es de maximización o minimización.
4. Haz clic en `Generar Modelo`.
5. Ingresa los coeficientes de la función objetivo.
6. Ingresa los coeficientes de las restricciones.
7. Ingresa el lado derecho de cada restricción.
8. Haz clic en `Resolver Modelo`.
9. Revisa las iteraciones y el resultado final.

## 8. Ejemplo de prueba

Maximizar:

```text
Z = 5x1 + 8x2
```

Sujeto a:

```text
2x1 + x2 <= 10

x1 + 3x2 <= 15

x1 + x2 <= 7

x1, x2 >= 0
```

Datos para ingresar:

- Variables: `2`
- Restricciones: `3`
- Tipo: `Maximización`

Función objetivo:

```text
5, 8
```

Restricción 1:

```text
2, 1, 10
```

Restricción 2:

```text
1, 3, 15
```

Restricción 3:

```text
1, 1, 7
```

Resultado esperado:

```text
x1 = 3
x2 = 4
Z = 47
```

## 9. Descripción del problema planteado

Una empresa de tecnología fabrica dos tipos de dispositivos electrónicos:

- Dispositivo Básico (`x1`)
- Dispositivo Premium (`x2`)

La empresa desea maximizar sus ganancias semanales.

Cada producto consume recursos limitados:
- horas de ensamblaje,
- horas de programación,
- capacidad máxima de producción.

El objetivo es determinar cuántas unidades fabricar de cada producto para obtener la máxima ganancia posible sin exceder las restricciones disponibles.

## 10. Nivel de dificultad del ejercicio

### Nivel: Intermedio

El ejercicio se considera intermedio porque:

- utiliza múltiples restricciones,
- requiere modelado matemático,
- usa variables de holgura,
- necesita iteraciones simplex,
- y requiere interpretación de resultados.

Sin embargo:
- todas las restricciones son tipo `<=`,
- no utiliza variables artificiales,
- y no requiere Método de Dos Fases.

## 11. Descripción del algoritmo de solución

El sistema implementa el Método Simplex Tabular.

El algoritmo funciona de la siguiente manera:

1. Se leen los datos ingresados por el usuario.
2. Se construye el tableau inicial.
3. Se agregan variables de holgura.
4. Se identifica la variable entrante.
5. Se identifica la variable saliente.
6. Se realizan operaciones de pivoteo.
7. Se generan nuevas iteraciones.
8. El proceso termina cuando la fila `Z` no tiene valores negativos.
9. Finalmente se muestra la solución óptima.

## 12. Notas importantes

- El modelo asume que todas las variables de decisión son no negativas: `x >= 0`.
- El sistema utiliza variables de holgura para convertir restricciones a forma estándar.
- El algoritmo utiliza operaciones fila para realizar el pivoteo.
- El método utiliza una tolerancia numérica pequeña para evitar errores de redondeo.
- Actualmente el sistema trabaja principalmente con problemas de maximización usando restricciones `<=`.