# HARDAX VT Intelligence

Aplicación independiente para consultar informes de VirusTotal API v3. El cliente web usa React/Vite y PWA; el paquete Android se genera con Capacitor 9 en GitHub Actions.

## Estado del proyecto

**Versión de desarrollo: 0.1.2. Las versiones Android iniciales se publican como prereleases de prueba, no como versiones estables de Play Store.**

El repositorio contiene el cliente web React/Vite, PWA y la configuración de Capacitor. La compilación Android se genera en GitHub Actions y se publica como prerelease con APK, SHA-256 e instrucciones.

## Funciones actuales

- Introducción manual de API Key de VirusTotal.
- Cálculo local de SHA-256 para un archivo seleccionado.
- Consulta de informes por SHA-256 mediante VirusTotal API v3.
- Oferta de subida solo después de un 404 y con confirmación explícita.
- Visualización de la respuesta JSON original.
- Exportación a JSON y HTML autocontenido.
- Interfaz adaptable a móvil y configuración PWA inicial.
- En Android, las peticiones usan CapacitorHttp y la pila HTTP nativa para evitar las restricciones CORS del WebView.
- TypeScript estricto, dependencias directas fijadas y auditoría de dependencias en GitHub Actions.

## Requisitos de desarrollo

- Node.js 24 o posterior.
- npm 10.9 o posterior.
- JDK 21 para compilación Android.
- Android SDK Platform 37.0 y Build Tools 37.0.0 para Capacitor 9.
- Git.

```bash
npm ci
npm run dev
```

Validación local:

```bash
npm run typecheck
npm run build
npm audit --audit-level=high
```

El lockfile package-lock.json está versionado y los workflows usan npm ci para instalar exactamente el árbol fijado. No regeneran ni modifican el lockfile durante la compilación.

## Seguridad importante

- Nunca guardes API Keys, tokens, contraseñas ni archivos privados en GitHub.
- La clave web solo permanece en memoria React, pero eso no la convierte en un secreto: extensiones, XSS, herramientas de desarrollo o un dispositivo comprometido pueden acceder a ella.
- No despliegues este cliente estático como servicio público multiusuario usando claves personales. Para eso hace falta un backend autenticado, con límites de uso y secretos guardados del lado servidor.
- VirusTotal puede compartir los archivos enviados y sus indicadores con su comunidad según el servicio y la cuenta. No subas APK privados o confidenciales.
- La app no sube archivos automáticamente.

Consulta SECURITY.md.

## Dependencias

Las dependencias directas tienen versiones exactas en package.json. Dependabot revisa semanalmente los paquetes npm y mensualmente las GitHub Actions. La auditoría automatizada falla si detecta vulnerabilidades de severidad alta o crítica; los avisos moderados se muestran para revisión sin bloquear el APK.

## Transporte y límites funcionales

- **Android APK:** CapacitorHttp está habilitado. Capacitor sustituye fetch/XMLHttpRequest por transporte HTTP nativo, por lo que las llamadas a VirusTotal no dependen del permiso CORS del WebView.
- **Web/PWA en navegador:** la consulta directa puede seguir bloqueada por CORS. VirusTotal documenta la API REST y el encabezado x-apikey, pero no ofrece en la documentación consultada una garantía de CORS para cualquier origen web. Para uso web fiable haría falta un backend propio, autenticado y con protección de API Keys.
- La subida actual está limitada a 32 MB. Los archivos mayores requieren el endpoint /files/upload_url.
- Tras una subida se muestra el ID de análisis, pero falta consultar/pollear el resultado hasta que termine.
- Falta una vista estructurada de atributos, motores, detecciones, metadatos y relaciones.
- La compilación Android requiere validación real de conectividad en un dispositivo físico.
- GitHub Pages no está activado y no hay URL pública de producción.

## Compilación Android

El workflow .github/workflows/release-android.yml:
1. Instala dependencias desde el lockfile.
2. Construye los recursos web con rutas relativas a la raíz para Android.
3. Genera el proyecto Android con Capacitor 9 si no existe un proyecto Gradle.
4. Sincroniza Capacitor y aplica la configuración de CapacitorHttp.
5. Configura JDK 21 y Android SDK Platform 37.0 / Build Tools 37.0.0.
6. Compila assembleDebug, verifica la firma APK y valida el identificador de paquete.
7. Sube el APK como artefacto y crea un GitHub prerelease con SHA-256 e instrucciones.

Para ejecutarlo manualmente: GitHub → Actions → Android APK release → Run workflow → main.

## Versionado y Releases Android

La versión de la app vive en package.json y debe coincidir exactamente con la etiqueta Git. Para publicar la siguiente versión:

1. Incrementa version en package.json (por ejemplo, 0.1.2 → 0.1.3).
2. Actualiza el número visible en src/App.tsx.
3. Espera a que la validación de main termine correctamente.
4. Crea y publica una etiqueta anotada v0.1.3 apuntando al commit validado.
5. El workflow Android valida la coincidencia de versiones, compila web y APK, y crea un GitHub Release prerelease con el APK y su SHA-256.

El APK inicial se construye como debug firmado automáticamente por Gradle. Es instalable para pruebas, pero no es una firma de distribución estable ni debe reutilizarse como clave de Play Store. La firma de producción requerirá un keystore privado guardado en GitHub Actions Secrets y una política de custodia/rotación de claves.
