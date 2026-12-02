# 📱 Generador de Código QR - PWD 2026

## Integrantes

Grupo B - 7° 2°

## Descripción

Este proyecto fue realizado para la Actividad 14 de PWD.

La página permite generar códigos QR a partir de una URL. El usuario ingresa la dirección de un proyecto, repositorio o encuesta y el sistema genera automáticamente un código QR que puede ser escaneado desde un celular.

También se tuvieron en cuenta algunos aspectos de accesibilidad y diseño responsive para que la página pueda utilizarse desde distintos dispositivos.

## Tecnologías utilizadas

* HTML
* CSS
* JavaScript
* QRCode.js

## Organización del proyecto

```text
Actividad14-QR/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## ¿Cómo funciona?

Primero se ingresa una URL en el campo correspondiente. Después se presiona el botón **"Generar QR"** y el código se muestra automáticamente en la página.

El sistema también verifica que la dirección ingresada sea válida. Si se ingresa una dirección incorrecta, muestra un mensaje avisando del error.

El botón **"Limpiar"** permite borrar la URL y generar otro código QR.

## Accesibilidad

La página está adaptada para utilizarse tanto desde una computadora como desde un celular.

También se agregaron etiquetas para los campos, navegación mediante teclado, mensajes de error y estilos visibles al seleccionar los elementos.

## Ejecución

Para utilizar el proyecto solamente hay que abrir `index.html` en un navegador.

Es recomendable utilizar **Live Server** desde Visual Studio Code.

## Recurso utilizado

La generación de los códigos QR se realiza mediante la librería **QRCode.js**.

## Objetivo

El objetivo de la actividad es aprender a generar códigos QR mediante JavaScript y relacionarlos con el proyecto integrador anual, facilitando el acceso a repositorios, encuestas y otros recursos sin tener que escribir URLs largas.
