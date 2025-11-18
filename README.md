# Micro-frontends React 

## Ejemplo de Micro Frontends con React + Vite

Este proyecto sirve como un **ejemplo práctico de micro frontends** utilizando **React** y **Vite**, donde se puede observar el **funcionamiento básico de esta arquitectura**.  
El objetivo principal es ofrecer a los desarrolladores una **primera visión sobre cómo crear pequeñas aplicaciones web independientes** que pueden **orquestarse entre sí** de manera eficiente, facilitando la construcción de sistemas escalables y modulares.

En este ejemplo, se utiliza principalmente la librería **[vite-plugin-federation](https://www.npmjs.com/package/@module-federation/vite)** para gestionar la **federación de módulos**, permitiendo que distintos micro frontends compartan componentes, estados y rutas de manera dinámica.  

Se recomienda revisar la documentación oficial de la librería para profundizar en las capacidades avanzadas y configuraciones disponibles:  
[vite-plugin-federation - npm](https://www.npmjs.com/package/@module-federation/vite)

Este ejemplo es ideal para:
- Aprender a estructurar micro frontends con React y Vite.
- Comprender cómo se realiza la **federación de módulos**.
- Experimentar con la comunicación entre micro frontends.


## Clonar proyecto

```bash
git clone git@github.com:haminton/micro-frontends-react.git
```

## Ejecutar el proyecto en local

Este repositorio contiene **tres proyectos React independientes** que conforman un ejemplo de **micro frontends**:

1. **shell**: Actúa como el **orquestador principal** de todos los micro frontends. Gracias a este contenedor, se pueden cargar dinámicamente **n** micro frontends según sea necesario, gestionando la comunicación y coordinación entre ellos.

2. **mfe1**: Este micro frontend ejemplifica la **comunicación desde un micro frontend hacia el contenedor principal (shell)**, enviando mensajes o eventos que pueden ser gestionados por el orquestador.

3. **mfe2**: Este micro frontend muestra la **comunicación desde el shell hacia el micro frontend**, permitiendo que el contenedor principal envíe datos o comandos al micro frontend.

---

### Pasos para ejecutar el proyecto

Para ver el proyecto en acción, es necesario abrir **tres terminales independientes**, una por cada micro frontend:

#### Ejecutar **shell**
```bash
cd shell
npm install
npm run preview
```


#### Ejecutar mfe1
```bash
cd mfe1
npm install
npm run preview
```

#### Ejecutar mfe2
```bash
cd mfe2
npm install
npm run preview
```

### Ejecución automática con pnpm

También puedes automatizar todo el flujo instalando dependencias y levantando los tres proyectos en paralelo con un solo comando (requiere tener [`pnpm`](https://pnpm.io/installation) instalado globalmente):

```bash
pnpm run bootstrap:dev
```

Este comando:
- Instala todas las dependencias definidas en `shell`, `mfe1` y `mfe2`.
- Inicia el modo `dev` de cada proyecto de manera paralela (útil para desarrollo local).

Si prefieres arrancar los entornos tal como se describe en la sección manual (compilando y sirviendo el build de Vite), puedes usar:

```bash
pnpm run bootstrap:preview
```

### Puertos asignados

Cada micro frontend utiliza puertos fijos para que sea fácil identificarlos en los logs cuando ejecutes `pnpm run dev-all` o `pnpm run preview-all`:

| Proyecto | Puerto por defecto |
|----------|--------------------|
| shell    | http://localhost:3000 |
| mfe1     | http://localhost:3001 |
| mfe2     | http://localhost:3002 |

Cada script imprime una línea similar a `[mfe1] ▶ Dev server: http://localhost:3001`, de modo que en la salida de la consola siempre sabrás qué puerto corresponde a qué aplicación.

Si necesitas cambiarlos (por ejemplo para evitar conflictos con otros servicios corriendo en tu máquina), basta con exportar las variables de entorno antes de ejecutar los comandos:

```bash
SHELL_PORT=4000 MFE1_PORT=4001 MFE2_PORT=4002 pnpm run dev-all
```

Los mismos valores se aplican tanto a `dev` como a `preview`, por lo que el `shell` continuará consumiendo los remotos en el puerto que definas sin requerir cambios adicionales en el código.

> **Importante:** La shell consulta los `remoteEntry.js` usando los mismos puertos definidos arriba. Si alguno de los puertos está ocupado, ahora Vite abortará (gracias a `strictPort`) en lugar de moverse automáticamente a otro puerto — esto evitaba que los micro frontends cargaran y dejaba la pantalla en blanco. Si ves un error de “port is already in use”, libera el puerto o vuelve a ejecutar el comando con las variables de entorno ajustadas.

> **Limitación de Vite MF:** El plugin `@originjs/vite-plugin-federation` solo genera `remoteEntry.js` cuando se ejecuta en modo *build/preview*. Por eso:
> - Usa `pnpm run preview-all` (o `bootstrap:preview`) cuando quieras ver los micro frontends dentro del `shell`. Este comando primero construye todos los proyectos y luego inicia los servidores de preview en paralelo, asegurando que los `remoteEntry.js` estén disponibles antes de que el shell intente cargarlos.
> - Usa `pnpm run dev` dentro de cada micro frontend solo cuando trabajes de forma aislada; en ese modo el `shell` no podrá consumirlos y mostrará pantalla en blanco con errores del tipo "Unexpected token `<`" o "404 Not Found" porque el `remoteEntry.js` no existe aún.