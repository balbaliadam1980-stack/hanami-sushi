/**
 * @file vitest.config.ts
 * @description Configuration de Vitest pour l'API.
 * @author Adam Foued Balbali
 * @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »
 */

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgres://hanami:hanami@localhost:5433/hanami_test',
      JWT_SECRET: 'secret-de-test-suffisamment-long-pour-zod-0123456789',
    },
  },
});
