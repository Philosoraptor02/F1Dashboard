# F1Dashboard

`Course:` COSC-219 Client-side Web Systems

`Authors:` Liam McDonald and Mikyle Holt

## 1. Project Description

The Formula 1 Season Dashboard is a client-side web application that allows Formula 1 fans to explore current-season driver standings, constructor standings, race schedules, race results, and individual driver profiles using live API data.

Users can search for drivers, filter upcoming races, select individual Grand Prix results, and save a favourite driver and constructor using localStorage. The application also includes a persistent colourblind mode and a responsive layout for desktop and mobile devices.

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
- CurrentdDriver standings
- Constructor standings
- Race schedules
- Driver information
- Individuald Driver season results

`Setup Requirements:`

No API key, database, server-side application, or additional configuration is required by the application. An active internet connection is required to retrieve data from the Jolpica F1 API.


## 5. Design Note

We chose to use localStorage to store the user's favourite driver, favourite constructor, and colourblind mode preference because it allows these preferences to persist between browser sessions without requiring a database or server-side application. We considered sessionStorage but rejected it because preferences would not persist after the browser session ended.

Storing preferences in JavaScript variables would also cause them to be lost when the page refreshed. Using localStorage provides persistent storage while maintaining the client-side architecture required by the project.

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

### Known Limitations
The supplied Lighthouse report covers the homepage using Chrome's mobile device emulation. Comprehensive testing with screen readers, alternative browsers, physical mobile devices, and other assistive technologies was not performed. Although no critical automated accessibility failures were identified on the audited page, full accessibility compliance cannot be guaranteed.

## 7. AI Use Statement

NotebookLM and Google Gemini were used to help us understand each other's code and become familiar with features implemented by our project partner.

Throughout the development of this project, AI tools such as ChatGPT and Gemini were used to assist with debugging, explaining JavaScript concepts, troubleshooting API requests, reviewing code, and suggesting implementation improvements.

AI was also used to assist with documentation, accessibility testing procedures, and reviewing the application against the project requirements.

AI-generated suggestions were reviewed, adapted where necessary, and tested before being incorporated into the application. 

### Automated Functionality Testing

ChatGPT assisted with automated functionality testing using Playwright and Chromium. Simulated API responses and browser storage were used to evaluate data rendering, search functionality, race filtering, favourite management, error handling, and responsive layouts.

Initial testing identified horizontal overflow at a viewport width of 320px. This was addressed by adjusting the minimum width of CSS Grid items. Following the correction, all 26 automated checks passed in the simulated testing environment.

Live API connectivity and deployment functionality were evaluated separately.

## 8. Division of Work

### Team Member Contributions


### Liam McDonald
```
-[Driver standings and driver search functionality.]

-[LocalStorage implementation for saving and managing favourite drivers.]

-[Accessibility testing using Google Chrome Lighthouse.]

-[Project documentation and README preparation.]

-[Final Reviews and Submissions]
```

### Mike H.
```
-[Constructor standings and constructor information.]

-[Race schedules and individual race results.]

-[User interface design and CSS styling.]

-[Driver profile pages and individual driver information.]

-[Responsive layout and navigation.]

-[JavaScript functionality and API data handling.]

-[Colour-blind accessibility mode.]

-Research and implementation of the Jolpica F1 API.
```
### Shared Contributions
```
-Project planning and initial application design.

-Integration of individual features into the final application.

-Debugging and functionality testing.

-Preparation for the final project demonstration.

-Final review and deployment through GitHub Pages.
```