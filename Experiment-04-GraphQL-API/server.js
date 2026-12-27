import express from "express";
import { graphqlHTTP } from "express-graphql";
import { buildSchema } from "graphql";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

// Sample student records (matching the lab manual illustration)
const students = [
  { id: "1", name: "Aarav", age: 20, branch: "CSE" },
  { id: "2", name: "Diya", age: 21, branch: "IT" },
];

// GraphQL schema definition
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

// Resolver functions matching the schema fields
const rootValue = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === String(id)) || null,
};

// Mount GraphQL middleware with GraphiQL enabled at /graphql
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});
