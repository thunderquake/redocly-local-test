import { use } from './client.js';
import { telemetry } from './client.telemetry.js';
import { SDK_VERSION } from './version.js';

use(
  telemetry({
    sdkName: "@testing_redocly/cafe-api-anna",
    sdkVersion: SDK_VERSION,
    client: '',
    endpoint: "https://otel.cloud.redocly.com/sdk/tk_8b7dd11bc69748588a470528/v1/traces",
  }),
);

export * from './client.js';
export { flush as flushTelemetry } from './client.telemetry.js';
