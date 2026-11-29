import 'dotenv/config';
import { createApp } from './src/app.js';
import { config } from './src/config/env.js';

const app = createApp();

app.listen(config.port, () => {
  console.log(`Canvas Diaries Studio API listening on port ${config.port}`);
  console.log(`Allowed CORS origins: ${config.allowedOrigins.join(', ')}`);
});
