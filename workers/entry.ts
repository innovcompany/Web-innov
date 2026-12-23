import openNextWorker from "../.open-next/worker.js";
import { purgeExpiredPostulaciones } from "./retention";
import { serveVideo } from "./video";

type WorkerEnv = CloudflareEnv & {
  SUPABASE_URL: string;
  SUPABASE_SERVICE_ROLE_KEY: string;
};

export default {
  fetch(request: Request, env: WorkerEnv, ctx: ExecutionContext) {
    if (new URL(request.url).pathname.startsWith("/video/")) {
      return serveVideo(request, env.ASSETS!);
    }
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
