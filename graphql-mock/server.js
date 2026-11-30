const express = require("express");
const { expressMiddleware } = require("@apollo/server/express4");
const { ApolloServer } = require("@apollo/server");
const { typeDefs, resolvers } = require("./schema");

const app = express();
const PORT = process.env.PORT || 8080;

async function start() {
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use("/graphql", express.json(), expressMiddleware(server));

  app.get("/health", (req, res) => {
    res.json({ status: "ok", service: "magento-graphql-mock" });
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Magento GraphQL mock rodando na porta ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Falha ao iniciar o servidor GraphQL:", err);
  process.exit(1);
});
