import { Plugin, rolldown } from "rolldown";

function a() {
  // deno-lint-ignore no-explicit-any
  (null as any).a;
}

function plugin(): Plugin {
  return {
    name: "rolldown-plugin",
    async transform() {
      a();
    },
  };
}

// error: Uncaught (in promise) TypeError: Cannot read properties of null (reading 'a')
// a();

// error: Uncaught (in promise) TypeError: Cannot convert undefined or null to object
const b = await rolldown({ input: "./deno.json", plugins: [plugin()] });
b.generate({});
