// `?scoped` is handled by plugins/admin-scoped.mjs; Vite's ambient `*.css`
// module type doesn't match a specifier that carries a query.
declare module "*.css?scoped";
