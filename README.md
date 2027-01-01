# HARDAX VT Intelligence

Aplicación independiente para consultar informes de VirusTotal API v3. El primer cliente es una PWA web; el cliente Android nativo se desarrollará en una fase posterior.

## Estado del proyecto

**Versión de desarrollo: 0.1.1. No es una versión de producción.**

El repositorio contiene el cliente web inicial, la configuración de TypeScript/Vite/PWA y validaciones automatizadas. Todavía no existe APK Android, despliegue público ni validación completa de las llamadas reales a VirusTotal.

## Funciones actuales

- Introducción manual de API Key de VirusTotal.
- Cálculo local de SHA-256 para un archivo seleccionado.
- Consulta de informes por SHA-256 mediante VirusTotal API v3.
- Oferta de subida solo después de un 404 y con confirmación explícita.
- Visualización de la respuesta JSON original.
- Exportación a JSON y HTML autocontenido.
- Interfaz adaptable a móvil y configuración PWA inicial.
- TypeScript estricto, dependencias directas fijadas y auditoría de dependencias en GitHub Actions.

## Requisitos de desarrollo

- Node.js 22.12 o posterior.
- npm 10.9 o posterior.
- Git.

```bash
npm install
npm run dev
```

Validación local:

```bash
npm run typecheck
npm run build
npm audit --audit-level=high
```

El workflow de GitHub crea el lockfile inicial si todavía no existe, instala con npm ci, revisa el árbol y ejecuta npm audit, TypeScript y el build. En el primer build verde sobre main, otro job guarda automáticamente package-lock.json en el repositorio. El lockfile y el directorio dist/ también se publican como artefactos. **Hasta que esa primera ejecución termine correctamente, package-lock.json seguirá ausente y la reproducibilidad local no estará cerrada.**

## Seguridad importante

- Nunca guardes API Keys, tokens, contraseñas ni archivos privados en GitHub.
- La clave web solo permanece en memoria React, pero eso no la convierte en un secreto: extensiones, XSS, herramientas de desarrollo o un dispositivo comprometido pueden acceder a ella.
- No despliegues este cliente estático como servicio público multiusuario usando claves personales. Para eso hace falta un backend autenticado, con límites de uso y secretos guardados del lado servidor.
- VirusTotal puede compartir los archivos enviados y sus indicadores con su comunidad según el servicio y la cuenta. No subas APK privados o confidenciales.
- La app no sube automáticamente archivos.

Consulta SECURITY.md.

## Dependencias

Las dependencias directas tienen versiones exactas en package.json. Dependabot revisa semanalmente los paquetes npm y mensualmente las GitHub Actions. La auditoría automatizada falla si detecta vulnerabilidades de severidad alta o crítica.

## Límites funcionales pendientes

- La conexión directa desde el navegador depende de CORS y todavía necesita validación real.
- La subida actual está limitada a 32 MB.
- Tras una subida se muestra el ID de análisis, pero falta consultar/pollear el resultado hasta que termine.
- Falta una vista estructurada de atributos, motores, detecciones, metadatos y relaciones.
- El lockfile generado por CI debe añadirse al repositorio.
- La carpeta android/ todavía es documentación, no un proyecto Gradle.
- GitHub Pages no está activado y no hay URL pública de producción.

## Roadmap inmediato

1. Conseguir una ejecución verde del workflow y revisar los artefactos.
2. Incorporar el lockfile definitivo.
3. Validar CORS, cuotas y respuestas reales de VirusTotal sin exponer la clave.
4. Completar seguimiento de análisis y vistas estructuradas.
5. Decidir si la PWA será estrictamente personal/local o usará un backend seguro.
6. Crear y compilar el cliente Android nativo.
