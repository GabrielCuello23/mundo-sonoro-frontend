# Frontend / landing

La landing y las experiencias públicas son multilenguaje obligatoriamente. Aplicar también las reglas del `AGENTS.md` del workspace.

- Provider: `components/i18n/language-provider.tsx`.
- Toda copia visible nueva debe existir para `es`, `en`, `pt`, `it`, `de` y `fr`.
- Usar `useLanguage().t("clave")`; no escribir texto de interfaz directamente en componentes.
- Ejecutar `npm run i18n:check`, `npm run lint` y `npm run build` antes de entregar.
