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