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

### Known Limitations
Although the application achieved a Lighthouse accessibility score of 100/100, testing was primarily conducted using Google Chrome. Comprehensive testing with screen readers, alternative browsers, and other assistive technologies was not performed. As a result, full accessibility compliance cannot be guaranteed.

No significant accessibility issues were identified during automated Lighthouse testing or manual keyboard navigation and responsive layout testing. However, comprehensive screen reader and cross-browser testing was not performed. These remain areas for future accessibility evaluation.

## 7. AI Use Statement

NotebookLM and gemini Were used to help understand eachothers work.

Throughout the development of this project, AI tools such as ChatGPT were used to assist with debugging, explaining JavaScript concepts, troubleshooting API requests, reviewing code, and suggesting implementation improvements.

AI was also used to assist with documentation, accessibility testing procedures, and reviewing the application against the project requirements.

AI-generated suggestions were reviewed, adapted where necessary, and tested before being 

## 8. Division of Work

### Team Member Contributions


### Liam McDonald
```
-[Driver standings and driver search functionality.]

-[Driver profile pages and individual driver information.]

-[LocalStorage implementation for saving and managing favourite drivers.]

-[JavaScript functionality and API data handling.]

-[Project documentation and README preparation.]
```

### Mike H.
```
-[Constructor standings and constructor information.]

-[Race schedules and individual race results.]

-[User interface design and CSS styling.]

-[Responsive layout and navigation.]

-[Colour-blind accessibility mode.]
```
### Shared Contributions
```
-Project planning and initial application design.

-Research and implementation of the Jolpica F1 API.

-Integration of individual features into the final application.

-Debugging and functionality testing.

-Accessibility testing using Google Chrome Lighthouse.

-Preparation for the final project demonstration.

-Final review and deployment through GitHub Pages.
```