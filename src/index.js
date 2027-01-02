/**
 * FREE AI GATEWAY — CLOUDFLARE WORKER ENTRYPOINT
 * Copyright (c) 2026 Yasser Abbas Haroon. All Rights Reserved.
 */

import { handleRequest } from './api/routes.js';
import { resetMemoryStoreForTests } from './core/db.js';

export { resetMemoryStoreForTests };

export default {
  async fetch(request, env, ctx) {
    return handleRequest(request, env, ctx);
  },
};
