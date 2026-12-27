// Experiment 08: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --quiet --file crud-operations.js

const studentDB = db.getSiblingDB("studentDB");
print("switched to db " + studentDB.getName());

// Start cleanly with 5 documents in studentDB.students (removes prior lab sample records only)
studentDB.students.deleteMany({});

// 1. CREATE: Insert five student documents
const insertResult = studentDB.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 19, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
]);
print("\nAfter insertMany(): inserted " + Object.keys(insertResult.insertedIds).length + " documents (acknowledged: " + insertResult.acknowledged + ")");

// 2. READ (ALL): Show count
print("Total documents: " + studentDB.students.countDocuments());

// 3. READ (FILTER with $gt): Find students older than 20
print("\nQuery: db.students.find({ age: { $gt: 20 } })");
const olderThan20 = studentDB.students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray();
olderThan20.forEach((doc) => print(JSON.stringify(doc)));

// 4. UPDATE ($set): Update Diya (CSE102) age from 21 to 22
const updateResult = studentDB.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);
print("\nAfter updateOne({ rollNo: 'CSE102' }, { $set: { age: 22 } }):");
print(JSON.stringify(updateResult));

// Verify updated document
const updatedDoc = studentDB.students.findOne({ rollNo: "CSE102" }, { _id: 0 });
print("Updated document: " + JSON.stringify(updatedDoc));

// 5. DELETE: Delete one student (CSE104 - Meera)
const deleteResult = studentDB.students.deleteOne({ rollNo: "CSE104" });
print("\nAfter deleteOne({ rollNo: 'CSE104' }):");
print(JSON.stringify(deleteResult));

// 6. VERIFY FINAL STATE
const remaining = studentDB.students.find({}, { _id: 0 }).toArray();
print("\nFinal remaining documents (" + remaining.length + "):");
remaining.forEach((doc) => print(JSON.stringify(doc)));
