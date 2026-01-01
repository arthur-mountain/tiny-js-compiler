import { inspect } from "node:util";

const compiler = (sourceCode: string) => {
  // TODO: tokenize

  console.log(inspect({}, { depth: null, colors: true }));
};

compiler(
  `
const x = test();
`,
);
