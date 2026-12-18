export type SecretName =
  | 'REACT_APP_API'
  | 'REACT_APP_FIREBASE_API_KEY'
  | 'REACT_APP_FIREBASE_AUTH_DOMAIN'
  | 'REACT_APP_FIREBASE_STORAGE_BUCKET';

/**
 * Each property is read directly so the build can inline it.
 * Locally those values come from `.env`.
 * On Cloudflare they come from the build variables of the same name.
 */
const env: Record<SecretName, string | undefined> = {
  REACT_APP_API: process.env.REACT_APP_API,
  REACT_APP_FIREBASE_API_KEY: process.env.REACT_APP_FIREBASE_API_KEY,
  REACT_APP_FIREBASE_AUTH_DOMAIN: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  REACT_APP_FIREBASE_STORAGE_BUCKET:
    process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
};

export function secret(name: SecretName): string | undefined {
  return env[name];
}
