function divide(numerator, denominator) {
    if (typeof numerator !== "number" || typeof denominator !== "number") {
        throw new Error("Arguments must be numbers");
    }
    if (denominator === 0) {
        throw new Error("Cannot divide by zero");
    }
    return numerator / denominator;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log("Error: " + error.message);
} finally {
    console.log("Work is done");
}

try {
    console.log(divide(10, 2));
} catch (error) {
    console.log("Error: " + error.message);
} finally {
    console.log("Work is done");
}

try {
    console.log(divide(10, "abc"));
} catch (error) {
    console.log("Error: " + error.message);
} finally {
    console.log("Work is done");
}