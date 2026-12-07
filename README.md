# Mundo Sonoro — Frontend

Aplicación web pública del marketplace musical multi-tenant: landing, catálogo, perfiles de productores, tiendas, descubrimiento, compras, playlists y acceso de usuarios.

## Stack

- Next.js + App Router
- TypeScript
- Tailwind CSS
- Lucide React

## Desarrollo local

```bash
npm install
yarn start:develop
```

Abrir [http://localhost:3000](http://localhost:3000).

## Scripts

- `yarn start:develop`: servidor de desarrollo con `.env.development`.
- `yarn dev:staging`: servidor de desarrollo con `.env.staging`.
- `yarn start:staging`: compila y sirve el build con `.env.staging`.
- `yarn start:prod`: compila y sirve el build con `.env.production`.
- `yarn build:staging` / `yarn serve:staging`: separa compilación y ejecución de staging.
- `yarn build:prod` / `yarn serve:prod`: separa compilación y ejecución de producción.
- `npm run lint`: validación ESLint.
- `npm run build`: build de producción.
- `npm run start`: servir el build de producción.

Los archivos `.env.development`, `.env.staging` y `.env.production` contienen únicamente la configuración de cada entorno. Las variables `NEXT_PUBLIC_*` se incorporan al bundle durante el build; por eso hay que definirlas antes de ejecutar `start:staging` o `start:prod`.
