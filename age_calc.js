
// age_calc.js
// Get the current date to set as the maximum selectable date
// in the date input field
let userInput = document.getElementById("date");
userInput.max = new Date().toISOString().split("T")[0];
let result = document.getElementById("result");



// Function to calculate age based on the input date
// and the current date
// It calculates the difference in years, months, and days
function calculateAge() {
    let birthDate = new Date(userInput.value);


    // Extract day, month, and year from the birth date
    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;
    let y1 = birthDate.getFullYear();


    // Get today's date
    let today = new Date();


    // Extract day, month, and year from today's date
    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();


    // Variables to hold the calculated age
    let d3, m3, y3;


    // Calculate the difference in years, months, and days
    y3 = y2 - y1;


    // Calculate months
    if (m2 >= m1) {
        m3 = m2 - m1;
    }else {
        y3--;
        m3 = 12 + m2 - m1;
    }


    // Calculate days
    if (d2 >= d1) {
        d3 = d2 - d1;
    }else {
        m3--;
        d3 = getDaysInMonth(y1, m1) + d2 - d1;
    }


    // Adjust if months go negative
    if(m3 < 0) {
        m3 = 11;
        y3--;
    }


    // Display the result
    console.log(y3 + " " + m3 + " " + d3);
    result.innerHTML = `You are <span>${y3}</span> Years, <span>${m3}</span> Months, <span>${d3}</span> Days old.`;
}


// Helper function to get the number of days in a given month
function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}