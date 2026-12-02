const APIurl = "http://10.0.0.215/moisture";
let autoWatered = false;
const ctx = document.getElementById("moisture-chart");

const moistureChart = new Chart(ctx, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Soil Moisture (%)",
            data: [],
            borderColor: "#103D27",
            backgroundColor: "rgba(232, 232, 91, 0.55)",
            borderWidth: 3,
            pointBackgroundColor: "#E8E85B",
            pointBorderColor: "#103D27",
            pointRadius: 4,
            tension: 0.3,
            fill: true
        }]
    },
    options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        }
    },
        scales: {
            y: {
                min: 0,
                max: 100,
                title: {
            display: true,
            text: "Soil Moisture (%)",
            color: "#103D27",
            font: {
                family: "Bagel Fat One"
            }
        },
                ticks: {
                    color: "#103D27",
                    font: {
                        family: "DM Mono"
                    }
                }
            },
            x: {
                title: {
                display: true,
                text: "Time",
                color: "#103D27",
                font: {
                family: "Bagel Fat One"
        }
},
                ticks: {
                    color: "#103D27",
                    font: {
                        family: "DM Mono"
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    }
});

async function getMoistureData(){

    try{
        const response = await fetch(APIurl, {
        signal: AbortSignal.timeout(10000)
        });
        const data = await response.json();
        const wateringMode = document.querySelector('input[name="watering-mode"]:checked').value;
        console.log(wateringMode, data.moisture, autoWatered);


    document.getElementById("connection-status").textContent = "Connected";
    document.getElementById("connection-icon").src = "images/connection_status.png";
    document.getElementById("wifi-status").textContent = "Online";
    document.getElementById("last-reading").textContent = new Date().toLocaleTimeString();


    document.getElementById("moisture-value").textContent = data.moisture + "%";
    document.getElementById("moisture-update").textContent = "Soil moisture at " + data.moisture + "%";
    
    moistureChart.data.labels.push(new Date().toLocaleTimeString());
    moistureChart.data.datasets[0].data.push(data.moisture);
    if (moistureChart.data.labels.length > 10) {
        moistureChart.data.labels.shift();
        moistureChart.data.datasets[0].data.shift();
    }
    moistureChart.update();

    if (data.moisture<= 30){
    document.getElementById("moisture-status").textContent = "I'm thirsty!";
} else if (data.moisture<= 80){
   document.getElementById("moisture-status").textContent = "I'm a happy plant!";
} else {
    document.getElementById("moisture-status").textContent = "I'm a little too wet!";
}
document.getElementById("status-check").textContent =
document.getElementById("moisture-status").textContent;
if (data.moisture > 30) {
    autoWatered = false;
}

if (wateringMode === "auto" && data.moisture <= 30 &&
    !autoWatered && !waterNowButton.disabled) {

    autoWatered = true;
    waterNowButton.click();
}
}catch(error){
    console.log("Connection failed:", error);
    document.getElementById("connection-status").textContent = "Disconnected";
    document.getElementById("connection-icon").src = "images/Disconnected_Status.png";
    document.getElementById("wifi-status").textContent = "Offline";
    document.getElementById("last-reading").textContent = "No readings yet";
    document.getElementById("moisture-value").textContent = "--%";
    document.getElementById("moisture-status").textContent = "Sensor unavailable";
    document.getElementById("moisture-update").textContent = "Sensor unavailable";
    document.getElementById("status-check").textContent = "Device offline";

}
}
getMoistureData();
setInterval(getMoistureData, 12000);
const waterNowButton = document.getElementById("water-now");
waterNowButton.addEventListener("click", async function() {
    waterNowButton.textContent = "Watering...";
    waterNowButton.disabled = true;
    try {
        const response = await fetch("http://10.0.0.215/water", {
            method: "POST",
            signal: AbortSignal.timeout(10000)
        });

        if (!response.ok) {
            throw new Error("Watering request failed");
        }

        const data = await response.json();
        document.getElementById("last-watered").textContent =
        "Completed at " + new Date().toLocaleTimeString();

    } catch (error) {
        console.log("Watering simulation failed:", error);
    } finally {
        waterNowButton.textContent = "Water Now";
        waterNowButton.disabled = false;
    }

});

const hour = new Date().getHours();
if (hour < 12) {
    document.getElementById("greeting").textContent = "Good Morning, Myshka!";
} else if (hour < 18) {
    document.getElementById("greeting").textContent = "Good Afternoon, Myshka!";
} else{
    document.getElementById("greeting").textContent = "Good Evening, Myshka!";
}
