# Publicar la librería en el Package Registry de GitLab

La librería Angular y el Storybook son entregables distintos: Storybook permite revisar los componentes; el paquete npm permite que Conta NG los instale y los importe. La salida compilada está en `dist/ds-ui` después de ejecutar `npm run build-library`.

## Datos que usa esta configuración

- Instancia: `test-gitlab.mecon.ar`.
- Registro: endpoint npm del proyecto que aloja el código: `https://test-gitlab.mecon.ar/api/v4/projects/<PROJECT_ID>/packages/npm/`.
- Nombre actual: `@dgsiaf/ui` (provisional hasta que desarrollo confirme el nombre y el scope definitivos).
- Autenticación CI: `CI_JOB_TOKEN`; no se guarda ningún token en el repositorio.

Para la publicación, el proyecto de GitLab debe permitir usar el Package Registry y el job debe ejecutarse en un runner disponible. El runner `okd` que requiere el pipeline actual figuraba sin contacto reciente; mientras siga así, GitLab dejará el job pendiente y no se podrá completar una publicación automatizada desde ese host.

## Flujo de publicación propuesto

1. Se acuerda una versión nueva en `projects/ds-ui/package.json`.
2. Se crea un tag de versión revisado por el equipo, por ejemplo `v0.1.0`.
3. Un job manual de GitLab construye la librería, genera un `.npmrc` temporal con el endpoint del proyecto y `CI_JOB_TOKEN`, y publica `dist/ds-ui`.
4. Conta NG configura el registro de GitLab y agrega la versión aprobada como dependencia.

Ejemplo para incorporar al `.gitlab-ci.yml` cuando el runner esté disponible y el equipo confirme que publicar desde un tag es su mecanismo:

```yaml
publish_ds_ui:
  stage: deploy
  image: node:22
  tags:
    - okd
  rules:
    - if: '$CI_COMMIT_TAG'
      when: manual
  script:
    - npm ci
    - npm run build-library
    - cd dist/ds-ui
    - echo "@dgsiaf:registry=${CI_API_V4_URL}/projects/${CI_PROJECT_ID}/packages/npm/" > .npmrc
    - echo "//${CI_SERVER_HOST}/api/v4/projects/${CI_PROJECT_ID}/packages/npm/:_authToken=${CI_JOB_TOKEN}" >> .npmrc
    - npm publish
```

Este fragmento es una guía para revisar, no está incorporado al pipeline ni probado contra el GitLab del Ministerio. El identificador del proyecto, el nombre/scope final y la disponibilidad del runner tienen que coincidir con la configuración real antes de activarlo. Nunca se debe subir un token personal a `.npmrc` ni al repositorio.

## Instalarlo desde Conta NG

Una vez publicado, Conta NG necesita autenticar contra el endpoint del proyecto y asociar el scope al registro interno. El token de lectura se configura como secreto del entorno o del pipeline de Conta NG, no dentro del código fuente. Desarrollo debe indicar qué tipo de token y permisos admite el GitLab del Ministerio y cómo se inyecta de forma segura.
