// I use this to point the React app at the Node backend — local dev uses localhost:3000
function resolveBackendUrl() {
  const fromEnv = import.meta.env.VITE_SOCKET_URL?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/$/, "");
  }
  return "http://localhost:3000";
}

export const BACKEND_URL = resolveBackendUrl();
