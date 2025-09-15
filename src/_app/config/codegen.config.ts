import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: `https://api.reel-recruits.com/graphql`,
  // schema: `http://localhost:4001/graphql`,
  documents: ["src/**/*.tsx"],
  ignoreNoDocuments: true, // for better experience with the watcher
  generates: {
    "./src/_app/gql-types/": {
      preset: "client",
    },
  },
};

export default config;
