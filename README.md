# Weather Forecast

A simple weather application that allows users to search for a location and retrieve current weather information.

The project was built with vanilla JavaScript as part of [The Odin Project](https://www.theodinproject.com/) to practise working with external APIs, asynchronous JavaScript and dynamic DOM manipulation.

## Live Demo

[View the live application](https://ttorres-02.github.io/weather-forecast/)

## Features

* Search for weather information by city or location.
* Display the resolved location returned by the API.
* Display the current weather description.
* Show the current temperature in Celsius.
* Show the perceived temperature.
* Show the daily maximum and minimum temperatures.
* Update the interface dynamically after each search.

## Built With

* JavaScript
* HTML5
* CSS3
* Visual Crossing Weather API
* Git
* GitHub Pages

## What I Learned

This project allowed me to practise:

* Making HTTP requests with the Fetch API.
* Working with `async` and `await`.
* Processing JSON responses from an external API.
* Extracting selected information from larger data objects.
* Handling user input and click events.
* Dynamically rendering API data in the browser.
* Converting temperature values from Fahrenheit to Celsius.
* Deploying a front-end application through GitHub Pages.

## Run Locally

Clone the repository:

```bash
git clone https://github.com/ttorres-02/weather-forecast.git
```

Enter the project directory:

```bash
cd weather-forecast
```

Open `index.html` in your browser.

You can also use a local development server, such as the Live Server extension in Visual Studio Code.

## Security Note

This is a front-end learning project that makes API requests directly from the browser.

API credentials embedded in client-side JavaScript can be viewed by users. A production implementation should restrict the API key to authorised domains or route requests through a secure backend service.

## Future Improvements

* Add validation for empty or invalid searches.
* Display a user-friendly error message when a location cannot be found.
* Add loading feedback while the request is being processed.
* Allow users to switch between Celsius and Fahrenheit.
* Display a multi-day forecast.
* Add weather icons and responsive mobile styling.
* Move API requests to a secure backend service.

## Project Background

This project was completed during my JavaScript learning path with The Odin Project.

My professional background is in law, privacy and regulatory compliance. Learning how applications interact with external APIs helps me better understand data flows, third-party services and the technical foundations of digital products.

## Author

**Tomás Torres**

* [GitHub](https://github.com/ttorres-02)

