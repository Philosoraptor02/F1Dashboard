# F1Dashboard
# Project Name

`Course:` COSC-219 Client-side Web Systems

`Authors:` Liam McDonald and Mikyle Holt

## 1. Project Description

The Formula 1 Season Dashboard is a client-side web application that allows Formula 1 fans to explore driver standings, constructor standings and race schedules using live API data.

Users can search for drivers, filter upcomingraces, view driver information and save their favourite drivers using browser storage.

## 2. Live Deployment

`Repository Link:` https://github.com/Philosoraptor02/F1Dashboard 

`Live Link:` https://philosoraptor02.github.io/F1Dashboard/

## 3. How to Run Locally

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if not already installed.
4. Right-click `index.html` and select Open with Live Server.

## 4. API

The application retrieves live Formula 1 data
from the Jolpica F1 public API.

`API Documentation:` https://github.com/jolpica/jolpica-f1/blob/main/docs/endpoints/driverStandings.md

`Base URL:` https://api.jolpi.ca/ergast/f1/

`The API is used to retrieve:`
- Driver standings
- Constructor standings
- Race schedules
- Driver information


## 5. Design Note

We chose to use localStorage to store users favourite drivers because it allows preferences to persist between browser sessions without requiring a database or server-side application.

We considered sessionStorage, but rejected it because saved favourites would not persist after the browser session ended. Storing the favourites only in a JavaScript array would also cause them to be lost when the page refreshed.

Using localStorage provides persistent storage while maintaining the client-side architecture required by the project.

## 6. Accessibility Statement

The application was tested using Chrome Lighthouse, keyboard navigation, Chrome DevTools responsive design mode and the W3C HTML Validator.

### Testing Performed

- Lighthouse accessibility score: [100] [LightHouse Report](<assets/lighthouse report.pdf>)
- Critical accessibility failures: [0]
- Keyboard navigation: [Pass]
- Visible focus indicators: [Pass]
- Responsive layout at 320px: [Pass]
- Responsive layout at 1440px: [Pass]
- HTML validation: [Pass]
