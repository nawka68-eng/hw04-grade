//დავალება 4 პირობითი ოპერატორები
const score = 100;
let grade;
if (score >= 91) {grade = "A";}
else if (score >= 81) {grade = "B";}
else if (score >= 71) {grade = "C";}
else if (score >= 61) {grade = "D";} 
else if (score >= 51) {grade = "E";}
else {grade = "F";}
const status = score >= 51 ? "passed" : "not passed";
let message;
switch (grade) {
     case "A":
        message = "Excellent result";
        break;
        case "B":
        message = "Good result";
        break;
        case "C":
        message = "Average result";
        break;
        case "D":
        message = "Below average";
        break;
        case "E";
        message = "Passable";
        break;
        default:
        message = "Needs improvement"; 
        }
        console.log(score, grade, status, message);
