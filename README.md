# Saúl Vargas — IA aplicada y automatización

Portafolio profesional bilingüe, desarrollado con Codex y Claude, que presenta proyectos de automatización, herramientas digitales y trabajo comunitario.

**[Visitar la página pública](https://saul-vargas-codex.latinking26us.chatgpt.site)** · [Perfil GitHub](https://github.com/latinking26us-hub)

![Vista del portafolio](docs/preview.jpg)

## Qué puedes ver

- **VARPAL:** presentación de flujos de logística y enlaces a registro de casillero y calculadora públicos.
- **VPPeptidesLab:** diseño web bilingüe con catálogo y consulta de documentación pública, presentado como caso de experiencia web.
- **SEO local:** organización de información y páginas locales de servicios.
- **Dimensionado:** prototipo de visión por computadora y balanza, en desarrollo.
- **Familia:** proyecto privado de responsabilidades y revisión parental, en desarrollo.
- **Nexo Voice:** herramienta local de activación por voz; versión pública en preparación.

Cada proyecto indica su etapa y alcance. Las ilustraciones son conceptuales; VPPeptidesLab incluye una captura de su web pública. No hay capturas de datos operativos privados. Este repositorio contiene el código de la web de presentación, no el código interno de los proyectos descritos.

## Privacidad y alcance

La publicación incluye únicamente HTML, CSS, JavaScript, recursos gráficos públicos y esta documentación. No contiene bases de datos, información de clientes, credenciales, configuraciones de servidores, código de facturación ni historial interno de VARPAL.

Los enlaces de VARPAL llevan a páginas públicas. La dirección de contacto es la que aparece en el portafolio. El formulario prepara un correo en la aplicación del visitante: no envía mensajes automáticamente, no guarda solicitudes y no requiere claves de API. El duelo ilustrado Codex × Claude tiene tres retos, respuestas preparadas en español e inglés, ganador al azar y revancha. Funciona completamente en el navegador, sin consumir APIs ni tokens; es una animación, no una comparación real de velocidad. Respeta la preferencia de movimiento reducido.

## Ejecutar localmente

No necesita dependencias de JavaScript ni compilación. Con Python instalado:

```bash
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abre `http://127.0.0.1:8000`. No uses ese servidor de desarrollo como servidor de producción.

## Estructura

```text
dist/
  index.html       Contenido bilingüe y estructura
  styles.css       Estilos base y diseño adaptable
  apple.css        Dirección visual clara, tipografía y composición
  app.js           Idiomas, filtros, guía y preparación del correo
  duel.css         Personajes y animación de la competición
  duel.js          Simulación local y revancha
  robots.txt
  assets/          Recursos gráficos públicos
docs/preview.jpg   Captura de la página pública
```

## Comprobaciones

Revisión visual en computadora y móvil, ausencia de desbordamiento horizontal en el tamaño móvil probado, alternancia español/inglés, filtros de proyectos y validación de mensaje obligatorio. La entrega de correos y los sistemas internos enlazados no forman parte de esas pruebas.

## English

A bilingual professional portfolio by Saúl Vargas, developed with Codex and Claude. It showcases applied AI, automation, digital tools and community teaching. This repository contains only the public presentation website. It does not publish VARPAL's internal software, infrastructure, credentials or customer data. Run locally with the Python command above; no JavaScript dependencies or build step are required.

## Autoría y licencia

© 2026 Saúl Vargas. Repositorio público para mostrar el trabajo realizado. Todavía no se ha elegido una licencia de código abierto; no se concede aquí una licencia MIT ni se atribuye a terceros una afiliación oficial. Codex y Claude son herramientas utilizadas en el desarrollo. Proyecto independiente de OpenAI y Anthropic.

## SEO e idiomas

Español en `/` e inglés en `/en/`, con canonical propio, hreflang recíproco, metadatos sociales, sitemap y JSON-LD de persona, sitio y proyectos. Las preguntas frecuentes describen el alcance y contacto. Edita `dist/index.html` y ejecuta `python scripts/build-locales.py`; valida con `python scripts/check-site.py`. Consulta [la revisión](docs/seo-review.md).
