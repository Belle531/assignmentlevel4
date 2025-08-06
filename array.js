const getPassingStudentNames = students => 
  students
    .filter(student => student.score >= 70)
    .map(student => `${student.name}`);

// Test the function
const students = [
  { name: "Cassandra", score: 90 },
  { name: "Andrea", score: 65 },
  { name: "Blandine", score: 85 }
];

const result = getPassingStudentNames(students);
console.log(result); // ["Cassandra", "Blandine"]