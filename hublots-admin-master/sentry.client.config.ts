import * as Sentry from "@sentry/nextjs";
import { NEXT_PUBLIC_SENTRY_DSN } from "./utils/constants";

Sentry.init({
  dsn: NEXT_PUBLIC_SENTRY_DSN || undefined,

  // Disable integrations if no DSN
  integrations: [],

  // Set tracesSampleRate to 1.0 to capture 100%
  tracesSampleRate: NEXT_PUBLIC_SENTRY_DSN ? 1.0 : 0,

  // Capture Replay for 10% of all sessions
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,

  // Disable if no DSN configured
  enabled: !!NEXT_PUBLIC_SENTRY_DSN,
});
