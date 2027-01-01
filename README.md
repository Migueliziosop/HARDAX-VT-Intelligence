# HARDAX VT Intelligence

Herramienta independiente para consultar informes de VirusTotal API v3 desde una PWA instalable y, en una fase posterior, un cliente Android nativo.

## Estado actual: scaffold 0.1.0

Este repositorio está inicializado. El paquete inicial de código fuente se entregó como archivo ZIP adjunto en la conversación de ChatGPT. Todavía no es una aplicación desplegada ni una APK instalable.

## Alcance acordado

- Introducir manualmente una API Key de VirusTotal.
- Calcular SHA-256 localmente de un APK seleccionado o consultar un hash pegado.
- Consultar el informe existente mediante VirusTotal API v3.
- Si VirusTotal responde que no existe el hash, ofrecer la subida del APK con confirmación explícita. Nunca subir automáticamente.
- Mostrar y conservar la respuesta original completa de VirusTotal.
- Exportar JSON completo y HTML autocontenido.
- No incorporar motores de análisis propios de HARDAX Privacy Auditor.
- Sin publicidad ni telemetría.

## Arquitectura prevista

- Web/PWA: React, TypeScript, Vite y vite-plugin-pwa.
- Android futuro: Kotlin, Jetpack Compose, Android Keystore y Storage Access Framework.
- API: VirusTotal v3.
- La PWA mantiene la API Key solo en memoria durante la sesión.
- El cliente Android deberá cifrar la clave con material protegido por Android Keystore.

## Seguridad y privacidad

**No publiques tu API Key en este repositorio ni la pegues en Issues, commits o capturas.**

Una clave introducida en una aplicación web no puede considerarse secreta frente a extensiones maliciosas, XSS o herramientas de desarrollo. Para un despliegue público se recomienda un backend proxy propio, autenticado y con gestión segura de secretos.

La API estándar de VirusTotal puede compartir archivos enviados e indicadores con su comunidad. No subas APK privados, confidenciales o que contengan datos personales. La subida siempre debe requerir confirmación explícita.

## Desarrollo local

Requiere Node.js 20 o posterior:

```bash
npm install
npm run dev
npm run build
```

## Limitaciones conocidas del scaffold

- La integración directa desde navegador depende de que VirusTotal permita las solicitudes CORS desde el origen utilizado.
- La subida inicial está limitada a 32 MB; los archivos mayores requieren implementar el flujo de URL de subida de VirusTotal.
- La carpeta Android es documentación de arquitectura, no un proyecto Gradle compilable todavía.
- No se ha validado aún una consulta real con una API Key.
- No hay APK de instalación ni URL PWA de producción en esta etapa.

## Próximos hitos

1. Incorporar el código fuente completo al repositorio.
2. Fijar versiones de dependencias y validar compilación TypeScript/Vite.
3. Completar manejo de errores, cuotas y consulta del estado de análisis tras una subida.
4. Probar la compatibilidad CORS real de VirusTotal.
5. Configurar GitHub Pages solo después de una compilación correcta y revisar el modelo de seguridad de la API Key.
6. Diseñar y compilar el cliente Android nativo.

