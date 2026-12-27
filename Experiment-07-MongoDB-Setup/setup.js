// Experiment 07: MongoDB Database and Collection Setup
// Run with: mongosh --file setup.js
// Or interactively in mongosh:
//   use studentDB
//   db.createCollection("students")
//   db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
//   db.students.find()

const studentDB = db.getSiblingDB("studentDB");
print("switched to db " + studentDB.getName());

// Create the "students" collection if it does not already exist
if (!studentDB.getCollectionNames().includes("students")) {
  const createResult = studentDB.createCollection("students");
  print("\ncreateCollection('students'):");
  printjson(createResult);
} else {
  print("\nCollection 'students' already exists.");
}

// Insert one sample student document so MongoDB persists studentDB
const insertResult = studentDB.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE",
});
print("\ninsertOne():");
printjson(insertResult);

// Verify collections and databases
print("\nCollections in studentDB:");
printjson(studentDB.getCollectionNames());

print("\nDatabases (studentDB is listed after inserting data):");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

// Retrieve and display inserted record(s)
print("\ndb.students.find():");
printjson(studentDB.students.find().toArray());
