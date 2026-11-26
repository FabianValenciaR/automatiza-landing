# Automatiza · automatiza.ec

Landing de Automatiza: software a la medida, automatizaciones y agentes de IA para pymes en Ecuador.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

- Textos, precios y contactos: `src/data/site.ts`
- Estilos y colores: `src/styles/global.css`
- Manual de marca: `/marca`

## Despliegue

Cada push a `main` publica el sitio con GitHub Actions (`.github/workflows/deploy.yml`):
compila, sube a S3, limpia la caché de CloudFront y verifica que la página responda.
Los pull requests solo compilan (`ci.yml`).

AWS se autentica por OIDC con un rol que solo acepta la rama `main` de este repo; no hay llaves en GitHub.
La configuración vive en las variables del repo: `AWS_ROLE_ARN`, `S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`.
