import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from 'react-oidc-context'
import './index.css'
import App from './App.tsx'

import { WebStorageStateStore, Log } from 'oidc-client-ts';

// Enable verbose logging for OIDC
Log.setLogger(console);
Log.setLevel(Log.INFO);

import { ErrorBoundary } from './components/ErrorBoundary';

const oidcConfig = {
  authority: "http://localhost:8081/realms/refugio-realm",
  client_id: "refugio-frontend",
  redirect_uri: window.location.origin + "/",
  post_logout_redirect_uri: window.location.origin + "/",
  response_type: "code",
  scope: "openid profile email",
  userStore: new WebStorageStateStore({ store: window.localStorage }),
  automaticSilentRenew: true,
  monitorSession: true, // Check for session changes at Keycloak
  loadUserInfo: true,
  onSigninCallback: () => {
    // Return to the page they were on, or root
    window.history.replaceState({}, document.title, window.location.pathname);
  }
};

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <AuthProvider {...oidcConfig}>
      <App />
    </AuthProvider>
  </ErrorBoundary>,
)
