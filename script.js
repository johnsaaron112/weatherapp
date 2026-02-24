const city= document.getElementById("city")
const btn=document.getElementById("btn")
const display=document.getElementById("display")
//https://geocoding-api.open-meteo.com/v1/search?name=Berlin
function getcordinates(){
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city.value}`)
    .then((res) => res.json())
    .then((data) =>{
        let lat= data.results[0].latitude
        let long=data.results[0].longitude
        getTemp(lat,long)
    })
}

function getTemp(lat,long){
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=true`)
    .then((res) =>res.json())
    .then((data)=>{
        console.log(data)
        display.innerHTML = `
        <h3>${data.current_weather.temperature} &deg; c</h3>
        `

    })
}
btn.addEventListener('click',getcordinates)