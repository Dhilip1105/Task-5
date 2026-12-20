
# Task 5 – Host a Static Website with GitHub Pages

**DevOps Internship – Elevate Labs**

 Name : Dhilip C

## Objective

Deploy a static website using GitHub Pages and
understand automatic website publishing.

## Tools Used

- HTML5
- CSS3
- JavaScript
- Open-Meteo API
- Git
- GitHub
- GitHub Pages
- Visual Studio Code

## Sample Application

SkyCast is a responsive weather dashboard that
retrieves weather information using the Open-Meteo API.

### Features

- City-based weather search
- Current temperature
- Weather conditions
- Humidity and wind speed
- Rain probability
- Seven-day weather forecast
- Responsive website design
- API error handling

## Implementation Steps

1. Created a static website using HTML, CSS and JavaScript.
2. Integrated the Open-Meteo weather API.
3. Tested the website locally.
4. Initialized a Git repository.
5. Created a GitHub repository and pushed the source code.
6. Configured GitHub Pages using the main branch.
7. Deployed the website publicly.
8. Verified automatic website publishing after a Git push.

## Deployment Workflow

```mermaid
flowchart TD
    A[Develop Website] --> B[Git Commit]
    B --> C[Push to GitHub]
    C --> D[GitHub Pages Build]
    D --> E[Automatic Deployment]
    E --> F[Live Website]
```

## GitHub Pages Configuration

| Setting | Value |
|---|---|
| Source | Deploy from a branch |
| Branch | main |
| Folder | / root |
| Hosting | GitHub Pages |

## Run Locally

```powershell
py -m http.server 3004 --bind 127.0.0.1
```

Local URL: http://127.0.0.1:3004

## Live Website

https://dhilip1105.github.io/Task-5/

## Screenshots

### Weather Dashboard

![Dashboard](screenshots/weather-dashboard.png)

### City Search

![City Search](screenshots/city-search.png)

### GitHub Pages Configuration

![GitHub Pages](screenshots/github-pages.png)

### Successful Deployment

![Deployment](screenshots/deployment-success.png)


## Learning Outcomes

- Static website development
- REST API integration
- GitHub Pages configuration
- Free website hosting
- Git version control
- Automatic website deployment

## Limitations

- Internet access is required to retrieve weather data.
- Weather data depends on Open-Meteo API availability.
- The application does not require a backend server.

## Conclusion

Successfully demonstrated static website hosting
and automatic deployment using GitHub Pages.

## Author

Dhilip C

DevOps Intern – Elevate Labs

GitHub: https://github.com/Dhilip1105
