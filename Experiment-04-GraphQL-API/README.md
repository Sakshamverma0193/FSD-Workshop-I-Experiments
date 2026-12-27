# Experiment 04: Building a Basic GraphQL API

- **Course Outcome:** CO3
- **Knowledge Level:** K3 (Apply)
- **Curriculum Exp. No.:** 4

## Aim / Problem Statement

Set up a basic GraphQL API using GraphQL with Express integration (`express-graphql` with GraphiQL enabled).

## Objectives

- Understand GraphQL schema, object type, query, and resolver.
- Create a `/graphql` endpoint using Express.
- Execute GraphQL queries in GraphiQL and interpret the JSON response.

## Requirements / Prerequisites

- Node.js LTS (tested with `v24.13.1`)
- npm (tested with `11.8.0`)
- Browser (for GraphiQL) or Postman / `curl`

## Concepts Demonstrated

- GraphQL schema definition (`buildSchema`) with a `Student` object type (`id`, `name`, `age`, `branch`)
- Query root type with `students` (list) and `student(id: ID!)` (single record)
- Resolver functions returning only requested fields
- Express middleware mounting with `graphqlHTTP` and `graphiql: true`

## Compatibility Note

The lab manual suggests `express@4`, `graphql`, and `express-graphql`. Because `express-graphql@0.12.0` declares a peer dependency on `graphql@^14.7.0 || ^15.3.0` (and is deprecated upstream in favor of `graphql-http`), this project installs:

- `express@4`
- `graphql@15`
- `express-graphql@0.12.0`

This preserves the exact `graphqlHTTP` + built-in GraphiQL experience described in the manual without peer-dependency conflicts.

## Files and Folder Explanation

- `package.json` — Package manifest with `"type": "module"`, dependencies, and `"start"` script.
- `package-lock.json` — Locked dependency versions for reproducible installs.
- `server.js` — Express server defining the GraphQL schema, resolvers, sample data, and `/graphql` endpoint.
- `README.md` — Documentation for Experiment 04.

## Installation / Setup

```bash
cd Experiment-04-GraphQL-API
npm install
```

## How to Run

```bash
node server.js
```

Or:

```bash
npm start
```

Open `http://localhost:4000/graphql` in a browser to use GraphiQL. Press `Ctrl+C` in the terminal to stop the server.

## Sample Queries and Expected Output

### 1. All students

```graphql
query {
  students {
    id
    name
    age
    branch
  }
}
```

Sample response:

```json
{
  "data": {
    "students": [
      { "id": "1", "name": "Aarav", "age": 20, "branch": "CSE" },
      { "id": "2", "name": "Diya", "age": 21, "branch": "IT" }
    ]
  }
}
```

### 2. Single student by ID

```graphql
query {
  student(id: "1") {
    name
    branch
  }
}
```

Sample response:

```json
{
  "data": {
    "student": { "name": "Aarav", "branch": "CSE" }
  }
}
```

## Actual Verification Performed

- **Environment:** Windows PowerShell, Node.js `v24.13.1`, npm `11.8.0`, Chrome (GraphiQL)
- **Endpoint:** `http://localhost:4000/graphql`
- **Observed Results:**
  - `POST /graphql` with `query { students { id name age branch } }` returned both student records (`Aarav`, `Diya`) with all requested fields.
  - `POST /graphql` with `query { student(id: "1") { name branch } }` returned only `name` and `branch` for `Aarav`.
  - GraphiQL loaded cleanly in Chrome and rendered the live query and JSON result.
- **Status:** Verified.

## Output Screenshot

- [`../output/Experiment-04.png`](../output/Experiment-04.png)

## Common Errors and Troubleshooting

- **Peer dependency conflict with `graphql@16`**: Install `graphql@15` when using `express-graphql@0.12.0`.
- **Port 4000 already in use**: Stop the conflicting process or run with `$env:PORT=4001; node server.js`.
- **GraphiQL blank page**: Ensure internet access is available (if assets load via CDN) or test the endpoint directly via Postman / `curl` POST with JSON `{ "query": "..." }`.

## Result

A basic GraphQL API was built using Express, `graphql`, and `express-graphql` with GraphiQL enabled at `http://localhost:4000/graphql`. Queries for both all students and a single student by ID returned exactly the requested fields.

## Viva Preparation

1. **How does GraphQL differ from REST?**  
   REST exposes multiple endpoints returning fixed data shapes, whereas GraphQL exposes a single endpoint (`/graphql`) where the client specifies exactly which fields it wants.
2. **What is a resolver in GraphQL?**  
   A function that fetches or returns the data for a specific field in the GraphQL schema.
3. **What is GraphiQL?**  
   An in-browser interactive IDE for writing, validating, exploring schema documentation, and executing GraphQL queries.
4. **Why does `student(id: "1") { name branch }` not return `age`?**  
   Because GraphQL only resolves and returns the fields explicitly requested in the client's query selection set.
