import openNextWorker from "../.open-next/worker.js";
import { purgeExpiredPostulaciones } from "./retention";

type WorkerEnv = CloudflareEnv & {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
};

export default {
  fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext) {
    return openNextWorker.fetch(request, env, ctx);
  },
  scheduled(
    _controller: ScheduledController,
    env: WorkerEnv,
    ctx: ExecutionContext,
  ) {
    ctx.waitUntil(purgeExpiredPostulaciones(env));
  },
};
