let h1E1 = document.getElementById("time")

setInterval(() => {
    let Datetime = new Date().toLocaleTimeString();
    h1E1.innerHTML = Datetime;
}, 1000);


// second function
let dating = document.getElementById('dating')
function two(){
    let dt = new Date();
    let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    let today = dt.getDay();
    let currentDay = days[today];
    console.log(currentDay)

    // months
    let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
let month = dt.getMonth();
console.log(month)
let currentMonth = months[month];
console.log(currentMonth);
// date 
let currentDate = dt.getDate();
console.log(currentDate);
let currentYear = dt.getFullYear();
console.log(currentYear)

document.getElementById('day').innerHTML = currentDay;
document.getElementById('date').innerHTML = `${currentMonth} ${currentDate}, ${currentYear}`
}
two()

setInterval(two, 60000);