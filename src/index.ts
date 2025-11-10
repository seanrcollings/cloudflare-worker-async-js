import { getSandbox } from "@cloudflare/sandbox";

export { Sandbox } from "@cloudflare/sandbox";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    const sandbox = getSandbox(env.Sandbox, "my-sandbox");

    if (url.pathname === "/run") {
      const result = await sandbox.runCode(
        `
async function main() {
  console.log("Starting code execution...");

  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log("Code execution complete.");

  return {
    key: "value",
  };
}

main();

        `,
        {
          language: "javascript",
        }
      );
      return Response.json(result);
    }

    return new Response("Try /run ");
  },
};
