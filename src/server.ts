import { serve } from "bun";
import { Runner, compilers } from "./index";

serve({
  port: 3000,

  async fetch(req) {
    const url = new URL(req.url);

    // Health check
    if (req.method === "GET" && url.pathname === "/health") {
      return Response.json({
        status: "ok",
      });
    }

    // Run code
    if (req.method === "POST" && url.pathname === "/run") {
      try {
        const body = (await req.json()) as {
  language: string;
  code: string;
  stdin?: string;
};

const language = body.language;
const code = body.code;
const stdin = body.stdin ?? "";

        if (!language || !code) {
          return Response.json(
            {
              error: "language and code are required",
            },
            {
              status: 400,
            }
          );
        }

        if (!(language in compilers)) {
          return Response.json(
            {
              error: "unsupported language",
            },
            {
              status: 400,
            }
          );
        }

        const result = await Runner.run(
          compilers[language as keyof typeof compilers],
          code,
          {
            timeoutMs: 2000,
            stdin,
          }
        );

        return Response.json(result);
      } catch (err) {
        return Response.json(
          {
            error: (err as Error).message,
          },
          {
            status: 500,
          }
        );
      }
    }

    return new Response("Not Found", {
      status: 404,
    });
  },
});

console.log("Server running on http://localhost:3000");