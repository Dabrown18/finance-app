import { createApp } from './app.js';

// The port comes from the environment in production; 3000 locally.
// The mobile app's default EXPO_PUBLIC_API_URL already points at :3000/api/v1.
const port = Number(process.env.PORT ?? 3000);

createApp().listen(port, () => {
  console.log(`API listening on http://localhost:${port}/api/v1`);
});
