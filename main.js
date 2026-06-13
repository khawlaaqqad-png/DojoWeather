//Hiding the weather for the days
var daysDiv = document.querySelector(".days");
daysDiv.style.display = "none";

//When a user selects a city, display an alert message saying "Loading weather report...", Show the day's div
function report(list){
    alert("loding weather report...");
    document.querySelector(".days").style.display = "flex";
}

//Once the user agrees to the cookie policy, hide the fixed notification.
function remove(button , notice){
    var mynotice = document.querySelector(notice);
    mynotice.remove();
}

//When the user adjusts the <select>, convert the temperatures from Celsius to Fahrenheit.
var isCelsius = true;

function changeTemp() {
    var temperature = document.querySelectorAll(".max, .min");
    var weatherUnit = document.querySelector("select").value;

    temperature.forEach(function(temp) {
        var value = parseInt(temp.innerText);

        if (weatherUnit === "F" && isCelsius) {
            temp.innerText = Math.round(value * 9 / 5 + 32);
        }

        if (weatherUnit === "C" && !isCelsius) {
            temp.innerText = Math.round((value - 32) * 5 / 9);
        }
    });

    isCelsius = (weatherUnit === "C");
}
