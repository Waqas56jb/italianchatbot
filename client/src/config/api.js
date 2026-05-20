/**
 * Production backend — Microsoft Azure App Service (Task 2).
 * After deploying the server to Azure, replace the URL below with your
 * App Service URL, e.g. https://your-app-name.azurewebsites.net
 */
export const BACKEND_PRODUCTION =
  "https://bella-napoli-api.azurewebsites.net";

function resolveBackendUrl() {
  const fromEnv = import.meta.env.VITE_SOCKET_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }

  if (import.meta.env.PROD) {
    return BACKEND_PRODUCTION;
  }

  return "http://localhost:3000";
}

export const BACKEND_URL = resolveBackendUrl();
