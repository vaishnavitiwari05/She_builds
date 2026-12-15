

function input() {
    rollno = prompt("Enter Roll Number");
    name = prompt("Enter Name");
    sub1 = prompt("Enter Name of Subject 1");
    sub2 = prompt("Enter Name of Subject 2");
    marks1 = parseInt(prompt("Enter Marks of Subject 1"));
    marks2 = parseInt(prompt("Enter Marks of Subject 2"));

    if (marks1 < 0 || marks1 > 100 || marks2 < 0 || marks2 > 100) {
        alert("Marks must be between 0 and 100");
        return false;
    }
    return true;
}

function calculate() {
    let total = marks1 + marks2;
    let avg = total / 2;
    let percentage = (total / 200) * 100;

    document.write("<div style='color:blue;width:500px;border:5px solid blue;margin:0 auto;padding:10px;'>");

    document.write("Roll Number: " + rollno);
    document.write("<br>Name: " + name);
    document.write("<br>Subject 1: " + sub1);
    document.write("<br>Subject 2: " + sub2);
    document.write("<br>Total Marks of " + name + " is " + total);
    document.write("<br>Average Marks of " + name + " is " + avg);
    document.write("<br>Percentage of " + name + " is " + percentage.toFixed(2) + "%");

    let grade;

    if (percentage >= 75) {
        grade = "Distinction";
    } else if (percentage >= 60) {
        grade = "A";
    } else if (percentage >= 50) {
        grade = "B";
    } else if (percentage >= 35) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    document.write("<br>Grade of " + name + " is " + grade);

    document.write('<table border="1" style="width:100%;border-collapse:collapse;margin-top:10px;">');
    document.write("<tr><td>Roll Number</td><td>" + rollno + "</td></tr>");
    document.write("<tr><td>Name</td><td>" + name + "</td></tr>");
    document.write("<tr><td>Subject 1</td><td>" + sub1 + "</td></tr>");
    document.write("<tr><td>Subject 2</td><td>" + sub2 + "</td></tr>");
    document.write("<tr><td>Total Marks</td><td>" + total + "</td></tr>");
    document.write("<tr><td>Average Marks</td><td>" + avg + "</td></tr>");
    document.write("<tr><td>Percentage</td><td>" + percentage.toFixed(2) + "%</td></tr>");
    document.write("<tr><td>Grade</td><td>" + grade + "</td></tr>");
    document.write("</table>");

    document.write("</div>");
}

