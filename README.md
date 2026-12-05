# Movie Watchlist

A responsive movie discovery and watchlist application built using HTML, CSS, and vanilla JavaScript. The application integrates with the OMDb API to search for movies and retrieve detailed information through asynchronous API requests.

## Overview

Movie Watchlist is a web application designed to help users discover movies, explore movie information, and eventually create their own personalized watchlist.

The project focuses on REST API integration, asynchronous JavaScript, dynamic DOM manipulation, responsive web design, and browser-based data persistence.

## Features

### Current Features

- Search for movies by title
- Retrieve matching movies using the OMDb API
- Fetch detailed movie information using unique IMDb IDs
- Display movie posters, titles, ratings, runtime, genres, and plot descriptions
- Dynamically render movie cards using JavaScript
- Responsive layout for mobile and desktop devices
- Basic API error handling

### Planned Features

- Add and remove movies from a personal watchlist
- Persistent watchlist using localStorage
- Dedicated watchlist page
- Search result pagination
- Loading indicators and improved error states
- Dark and light theme switching
- Movie filtering and sorting
- Improved UI and user experience
- API response caching and performance optimization

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic webpage structure |
| CSS3 | Styling and responsive layouts |
| JavaScript (ES6+) | Application logic and DOM manipulation |
| OMDb API | Movie search and information retrieval |
| Fetch API | HTTP requests |
| Async/Await | Asynchronous operations |
| localStorage | Planned watchlist persistence |

## How It Works

1. The user enters a movie title into the search bar.
2. The application sends a search request to the OMDb API.
3. The API returns matching movies and their unique IMDb IDs.
4. Additional API requests retrieve detailed information for each movie.
5. JavaScript dynamically generates movie cards.
6. The results are displayed on the webpage.

The planned watchlist functionality will allow users to save and manage selected movies using localStorage.

## API Integration

The application uses the Open Movie Database (OMDb) API.

Search for movies:

```
https://www.omdbapi.com/?apikey=YOUR_API_KEY&s=MOVIE_TITLE
```

Retrieve detailed movie information:

```
https://www.omdbapi.com/?apikey=YOUR_API_KEY&i=IMDB_ID
```

Official documentation: https://www.omdbapi.com/

## Getting Started

1. Clone or download this repository.
2. Obtain an API key from https://www.omdbapi.com/apikey.aspx.
3. Configure your API key in the JavaScript file for local development.
4. Open index.html using a local development server such as VS Code Live Server.
5. Enter a movie title and explore the results.

Do not commit private API keys to the repository.

## Learning Objectives

This project provides practical experience with:

- REST APIs and HTTP requests
- JSON objects and arrays
- JavaScript promises
- Asynchronous programming with async/await
- Nested API requests
- Event listeners and form handling
- Dynamic HTML generation using template literals
- DOM manipulation
- CSS Flexbox and responsive design
- Browser storage and client-side state management

## Development Roadmap

- [x] Basic HTML structure
- [x] Movie search API integration
- [x] Retrieve detailed movie information
- [x] Dynamic movie card rendering
- [x] Responsive CSS styling
- [ ] Add to watchlist functionality
- [ ] Remove from watchlist functionality
- [ ] localStorage integration
- [ ] Dedicated watchlist page
- [ ] Improved loading and empty states
- [ ] Pagination and filtering
- [ ] Performance optimization
- [ ] UI/UX improvements
- [ ] Production deployment

## Project Status

Under active development. The initial version focuses on movie discovery, API integration, and dynamic rendering. Additional functionality, performance improvements, and design enhancements will be introduced in future updates.

## Acknowledgements

- Scrimba — Initial project inspiration and learning resources.
- OMDb API — Movie information and metadata.

## Author

Developed by [Arpit Devashetti](https://github.com/Arpit-AD2609).
