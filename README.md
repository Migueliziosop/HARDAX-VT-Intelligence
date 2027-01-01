# HARDAX VT Intelligence

Herramienta independiente para consultar informes de VirusTotal API v3 desde una PWA instalable y, en una fase posterior, un cliente Android nativo.

## Estado actual: scaffold 0.1.0 integrado

El código fuente inicial ya está incorporado en este repositorio. Es una base de desarrollo, no una versión de producción: aún no hay APK compilable, despliegue público ni validación completa contra VirusTotal.

## Funciones incluidas en el scaffold

- Introducir manualmente una API Key de VirusTotal.
- Calcular SHA-256 localmente de un APK seleccionado o consultar un hash pegado.
- Consultar el informe existente mediante VirusTotal API v3.
- Si VirusTotal responde 404 y se seleccionó un APK, ofrecer su subida con confirmación explícita. Nunca subir automáticamente.
- Mostrar la respuesta JSON recibida.
- Exportar JSON y HTML autocontenido.
- Interfaz web adaptable a móvil y manifest PWA inicial.
- Workflow de GitHub Actions para validar TypeScript y compilar Vite.

## Arquitectura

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

## Limitaciones pendientes

- La integración directa desde navegador depende de que VirusTotal permita las solicitudes CORS desde el origen utilizado. Aún no se ha validado.
- La subida inicial está limitada a 32 MB; los archivos mayores requieren implementar el flujo de URL de subida de VirusTotal.
- Tras subir un archivo, falta consultar el recurso de análisis hasta obtener el resultado final.
- Falta mejorar la presentación estructurada de atributos, motores, detecciones y metadatos del informe.
- Las dependencias aún necesitan fijarse y generar un lockfile reproducible.
- El workflow está creado, pero no hay ejecución de CI confirmada todavía.
- La carpeta Android es documentación de arquitectura, no un proyecto Gradle compilable.
- No hay APK de instalación ni URL PWA de producción.

## Próximos hitos

1. Fijar dependencias y generar lockfile.
2. Obtener una compilación limpia y revisar errores de TypeScript/Vite.
3. Completar seguimiento de análisis, cuotas y errores de API.
4. Validar CORS y el comportamiento real de VirusTotal.
5. Elegir un modelo seguro para la API Key antes de publicar la PWA.
6. Configurar GitHub Pages cuando la compilación y el modelo de seguridad estén listos.
7. Diseñar y compilar el cliente Android nativo.
