/// <reference types="vite/client" />

/**
 * Without this, `import.meta.env` is `any` and every read off it silently
 * defeats type checking.
 */
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_LOGO_URL: string;
  readonly VITE_COMPANY_NAME: string;
  readonly VITE_COMPANY_URL: string;
  readonly VITE_REPO_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
