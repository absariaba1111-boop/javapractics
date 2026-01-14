// let age = prompt("Enter your age:");
// let hasAdmitCard = prompt("Do you have admit card? (yes/no)");
// let feePaid = prompt("Is fee paid? (yes/no)");
// let lateMinutes = prompt("Enter late minutes:");
// let warningsCount = prompt("Enter warnings count:");

// // BASIC REQUIREMENTS
// if (age < 18 || hasAdmitCard !== "yes" || feePaid !== "yes") {
//     document.write("Entry Denied due to missing requirements");
// }

// // ALL BASIC RULES PASSED
// else {

//     // LATE RULE (Nested if)
//     if (lateMinutes > 10) {

//         // student is late → post increment
//         warningsCount++;

//         if (warningsCount >= 2) {
//             // rule break → pre increment
//             ++warningsCount;
//             document.write("Entry Denied due to late arrival");
//         }
//         else {
//             document.write("Entry Allowed with Warning");
//         }

//     } 
//     else {
//         document.write("Entry Allowed");
//     }
// }




let array = ["junk", "crew", "tools", "error", "fuel", "noise", 
 "food", "broken panel", "water", "trash", "supplies", 
 "oxygen", "spare parts", "debris", "lab equipment"]


 let result = array.slice(1, 10); 
  array.shift();
result.splice(2,1);
result.splice(3,1)
result.splice(4,1)
result.splice(5,1,"spare parts","Lab equipment")
result.push("supplies","oxygen")
 alert(result)


 