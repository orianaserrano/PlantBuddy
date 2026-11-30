const APIurl = "http://10.0.0.215/moisture";

async function getMoistureData(){
    const response = await fetch(APIurl);
    const data = await response.json();
    console.log(data);

    document.getElementById("moisture-value").textContent = data.moisture + "%";

    if (data.moisture<= 30){
    document.getElementById("moisture-status").textContent = "I'm thirsty!";
} else if (data.moisture<= 80){
   document.getElementById("moisture-status").textContent = "I'm a happy plant!";
} else {
    document.getElementById("moisture-status").textContent = "I'm a little too wet!";
}
}

getMoistureData();
setInterval(getMoistureData, 2000);