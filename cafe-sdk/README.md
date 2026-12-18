# @testing_redocly/cafe-api-anna

The TypeScript client for cafe.

## Install

```sh
npm install @testing_redocly/cafe-api-anna
```

## Usage data

This package sends usage counts to Redocly, so that the owner of the API can see how the API is used.
Once a minute, the package sends one event for each operation that the application called in that minute.
One event contains:

- The operation ID, the length of the window, the number of calls and attempts, and the total duration of the calls.
- The number of calls for each outcome (2xx, 3xx, 4xx, 5xx, network error, timeout, aborted) and for each latency range.
- The package name and version, the generator version, the language, and the runtime (Node.js, Bun, or Deno) and its version.

The package does not send the URL, the parameters, the headers, or the body of a request.
The package does not send usage data from a browser.

### Turn off usage data

Set one of these environment variables for the application:

```sh
REDOCLY_SDK_TELEMETRY=off
DO_NOT_TRACK=1
```

### Send the last counts before the process stops

The counts of the current minute are lost when the process stops before the next send.
Await `flushTelemetry()` before `process.exit()`, in a signal handler, and at the end of a serverless handler:

```ts
import { flushTelemetry } from '@testing_redocly/cafe-api-anna';

process.on('SIGTERM', async () => {
  await flushTelemetry();
  process.exit(0);
});

export async function handler() {
  // Call the API here.
  await flushTelemetry();
}
```
