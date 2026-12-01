# Revisión de visibilidad — 1 de diciembre de 2026

Alcance: el portafolio público de Saúl Vargas. La web de VPPeptidesLab se consultó como referencia pública; no se modificó su implementación.

## Qué cambió

| Hallazgo | Mejora | Comprobación |
| --- | --- | --- |
| Faltaba el caso VPPeptidesLab | Ficha con captura pública, propósito, alcance y enlaces | Sitio y registro público consultados; ficha verificada en escritorio y móvil |
| Ambos idiomas compartían una URL y dependían de preferencia local | Español en `/`, inglés en `/en/`; idioma estable según la URL | Navegación real ES/EN y contenido inicial en cada HTML |
| No había sitemap declarado | XML con las dos páginas y referencia en robots.txt | XML analizado y URLs comprobadas |
| Faltaba contexto estructurado de autor y proyectos | Person, WebSite, CollectionPage e ItemList | JSON analizado, seis proyectos vinculados a IDs reales y revisión en DOM |
| Faltaba imagen para compartir | Metadatos sociales con captura pública del portafolio | Archivo y metadatos presentes |
| Alcance y contratación dispersos | Tres preguntas frecuentes visibles en ambos idiomas | Contenido comprobado y contacto conserva correo revisable |

## Lo que ya estaba bien

Contenido principal en HTML, sitio estático sin dependencias externas de JavaScript, HTTPS en la publicación, formulario sin almacenamiento de mensajes, enlaces públicos separados de sistemas privados y estados de proyecto explícitos. Se conservó el diseño claro y el duelo ilustrado sin llamadas de IA.

## Límites de esta revisión

Los chequeos locales verifican estructura, enlaces internos, canonical, hreflang, JSON-LD y sitemap; no equivalen a una validación externa de resultados enriquecidos. No se midieron Core Web Vitals de campo ni conversiones. No se enviaron URLs a Search Console ni se verificó indexación. No se prometen posiciones, citas de IA, ventas ni resultados clínicos. La captura de VPPeptidesLab es una referencia de diseño, no una certificación de su catálogo.

GEO se aplica aquí como contenido claro, accesible y coherente para personas y buscadores. No se añadieron reseñas, estadísticas, credenciales ni resultados inventados. Google indica que no exige archivos ni marcado especial para sus funciones de IA.

## Fuentes públicas

- [VPPeptidesLab](https://vppeptideslab.com/)
- [Registro público de VP Peptides](https://vppeptideslab.com/verify)
- [Google: funciones de IA y tu sitio web](https://developers.google.com/search/docs/appearance/ai-features)

## Seguimiento recomendado

Medir impresiones, clics y consultas en Search Console cuando la propiedad esté verificada. Registrar consultas recibidas y origen conocido antes de atribuir mejoras de ventas al sitio. Mantener las fichas y sus estados actualizados con evidencia.
