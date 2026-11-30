const APIurl = "http://10.0.0.214/moisture";

async function getMoistureData(){
    const response = await fetch(APIurl);
    const data = await response.json();
    console.log(data);

    document.getElementById("moisture-value").textContent = data.moisture + "%";
    
}

getMoistureData();
setInterval(getMoistureData, 2000);