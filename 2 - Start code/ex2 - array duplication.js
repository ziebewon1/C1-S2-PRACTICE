// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An", lastName: "Nguyen", age: 20, batch: "A" },
  { firstName: "Bình", lastName: "Pham", age: 22, batch: "B" },
  { firstName: "Cẩm", lastName: "Le", age: 21, batch: "C" },
  { firstName: "An", lastName: "Tran", age: 19, batch: "B" }, // Duplicate first name !

];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {age} newAge  - the student new age
 * @param {string} batch - the student batch
 * @param {string} lastName - the student last name
 */
function updateStudentAge(firstName, lastName, batch, newAge) {
  let student = STUDENTS_DATA.find(
    (s) => s.firstName === firstName && s.lastName === lastName && s.batch === batch
  );
  if (student) {
    student.age = newAge;
    console.log("Student found and age updated.");
  } else {
    console.log("Student not found.");
  }
}

// 1 - Update An age to 30
updateStudentAge("An", "Nguyen", "A", 30);
updateStudentAge("An", "Tran", "B", 25);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA, null, 2));
