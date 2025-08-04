async function getWeatherData(cityToFetch){

    try{
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityToFetch}?key=EFJ4UX4FGB7CDQ65NEAQ7C8GK`, {mode: 'cors'});
    const cityData = await response.json()


    return {
        resolvedAddress: cityData.resolvedAddress,
        temp: cityData.currentConditions.temp,
        currentDescription: cityData.description,
        tempMax: cityData.days[0].tempmax,
        tempMin:cityData.days[0].tempmin, 
        feelsLike: cityData.currentConditions.feelslike
        

    }
    } catch(error){
        console.log('El error es el siguiente: ' + error)
    }

}





async function data(userInput){

    const cityToDisplay = await getWeatherData(userInput);
    renderWeatherC(cityToDisplay)
 
}





//get user input

const inputValue = document.querySelector('#input');
const searchBtn = document.querySelector('#search-button');


searchBtn.addEventListener('click', function(e){


    data(inputValue.value)
    inputValue.value = ''
})


//render data 

const renderWeatherC = function(data){

    const display = document.querySelector('#display');
    display.innerHTML = ''

    const city = document.createElement('h3');
    city.innerText = data.resolvedAddress;
    display.appendChild(city);

    const description = document.createElement('h4');
    description.innerText = data.currentDescription;
    display.appendChild(description);

    const temp = document.createElement('h4');
    temp.innerText =  'Temperature: ' + farToC(data.temp).toFixed(1) + ' C'
    display.appendChild(temp)

    const feelsLike = document.createElement('h4');
    feelsLike.innerText = 'Feels like: ' + farToC(data.feelsLike).toFixed(1) + ' C'
    display.appendChild(feelsLike)

    const tMax = document.createElement('h4');
    tMax.innerText = 'Max: ' + farToC(data.tempMax).toFixed(1) + ' C';
    display.appendChild(tMax)

    const tMin = document.createElement('h4');
    tMin.innerText = 'Min: ' + farToC(data.tempMin).toFixed(1) + ' C';
    display.appendChild(tMin)
 

}



const farToC = function(num){
    return ((num - 32) * 5) / 9
}

