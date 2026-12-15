function addition(a, b) {
    document.write("Addition = " + (a + b));
}

function subtraction(a, b) {
    document.write("Subtraction = " + (a - b));
}

function multiplication(a, b) {
    document.write("Multiplication = " + (a * b));
}

function division(a, b) {
    if (b == 0) {
        document.write("Division by zero is not possible");
    } else {
        document.write("Division = " + (a / b));
    }
}