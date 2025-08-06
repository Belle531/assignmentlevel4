# getPassingStudentNames JavaScript Exercise

This project contains a simple JavaScript function that filters and returns the names of students who passed based on their scores. A student passes if their score is greater than or equal to 70.

## Table of Contents

- [Description](#description)
- [Files](#files)
- [Step-by-Step Instructions](#step-by-step-instructions)
- [How to Run the Code] (#how-to-run-the-code)
- [Testing with Your Own Data] (#testing-with-your-own-data)
- [Notes](#notes)

---

## Description

- **Functionality:**  
  The function takes an array of student objects (each with a `name` and `score` property) and returns a new array containing only the names of those students who passed (score >= 70).
- **JavaScript Features Used:**  
  - `map`
  - `filter`
  - Arrow functions
  - `const`
  - Template literals

---

## Files

- `advancejs1.js` – Contains the main function and a test example.
- `README.md` – This guide.

---

## Step-by-Step Instructions

### 1. Clone or Download the Project

If you haven't already, clone this repository or download the files to your computer.

### 2. Open the Project Folder

Open a terminal and navigate to the folder containing `advancejs1.js`:

bash
cd path/to/your/project-folder

### 3. Review the Code

Open `advancejs1.js` in your code editor to see the function and example.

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

### 4. Run the Code

In your terminal, run:

bash
node advancejs1.js

**Expected Output:**

[ 'Cassandra', 'Blandine' ]

## How to Test with Your Own Data

1. Open `advancejs1.js` in your editor.
2. Change the `students` array to include your own names and scores.
3. Save the file.
4. Run the code again with:

bash
node advancejs1.js

## Notes

- Make sure you have [Node.js](https://nodejs.org/) installed to run JavaScript files from the terminal.
- You can copy the function into your own projects or test it with different datasets as needed.
