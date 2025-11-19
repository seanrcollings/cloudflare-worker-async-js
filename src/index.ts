import { getSandbox } from "@cloudflare/sandbox";

export { Sandbox } from "@cloudflare/sandbox";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const sandbox = getSandbox(env.Sandbox, "my-sandbox");

    if (url.pathname === "/run") {
      const results = [];
      for (let i = 0; i < 20; i++) {
        const context = await sandbox.createCodeContext({
          language: "javascript",
        });

        const result = await sandbox.runCode("const value = 2;", { context });
        results.push(result);
        sandbox.deleteCodeContext(context.id);
      }

      return Response.json(results);
    }

    return new Response("Try /run ");
  },
};
