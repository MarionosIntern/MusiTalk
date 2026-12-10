# MusiTalk

MusicTalk (musitalk for short) is a fullstack application that allows users to search, like, and reivew music from the Spotify catalog. They can save their favorite songs, see what other people think about them, and open them in the Spotify Brower application. Users don't need an account to search songs, but they do need one to like and comment. 

## Technologies

Frontend
* React/ React Router
* Vite

Backend
* Node.js + Express
* PostgreSQL
* Spoitfy Web API
* JWT Authentication
* bcrypt.js

## SetUp Instructions
In git bash 
1. `cd \musitalk`(If not in correct directory) MusiTalk\musitalk
2. `npm install`
3. `npm run dev`


## Live App URL
 `https://musitalk-n7ql.onrender.com`

 ## Reflection 
 Design Choices:
 
 I chose React for the frontend because it's component based archetecture made it easier to organize MusicTalk into reusable components and seperate pages. This helped me mentally keep track of the interface as I implemented features. Also, I am more familiar with React than something like Next.js. At first, I wanted to use Next.js to explore the framework past what we learned in class, but considering the time constraint and my overall schedule load, I decided to side with familiarity. 

 For the backend, I chose Node.js and Express because they allowed me to buid API endpoints that connected the frontend to the database and Spotify API. I seperated the backend into routes, controllers, models, and middeware to keep the responsibilites organized and make the application easier to maintain. Just like with React, we've been using Node.js/Express throughout the semester, so it made sense to use a more familiar framework.

 I chose PostgreSQL for the database on Neon because MusicTalk required structured relationships between users, songs, likes, and reviews. The relational schema allowed for me to use primary keys, foreign keys, and unique contraints for data integrity and authenticity. 

Challenges:

One of the biggest challenges was integrating the Spotify API with my own backend and database. MusicTalk needed to retrive song information from Spotify while keeping track of it's own song catalog. To keep API communication as smooth as I can, I seperated the Spotify's API from the application's database operations. When I first thought of MusicTalk, I didn't want to make the 3rd party API integral to the application's functionality, but it was hard to think of something that I didn't already do or that I found it boring to make. I truly underestimated the amount of careful work and mental organization it took to integrate it. 

Another big challenge was implementing authentication and connecting it to protected functionality. I used password hashing and JWT based authentication with HTTP only cookies to manage user sessions and protect certain endpoints. I wanted to incorporate things we've learned in class recently such as sessions and cookies since I discarded the Next.js version. 

Like usual, a huge challenge was consistency and debugging. Everytime I thought I was good to test the server or check out the frontend, something broke; the components wouldn't render, importing issues, database and server mismatches, case sensitivity, ect. 

Learning Outcomes:

Throughout this project, I gained a better understanding of how fontend and backend technologies work together to create full stack application. Despite the rigor and time it took to make this, it shows how complex and thoughtful deployed applications are at scale; database management, sercurity, authentication, and architectural organization. I also learned how to implement authentication and handle user sessions with a full application. 

Even though I used Render a handful of times, I learned to carefully pay attention to logs when my build failed and debugged accordingly. All things come together and if anything is wrong with build/start commands, env variables, and/or directory complications, it will fail to deploy. 

Future Work:

With more time and better understanding of these technologies, I would like to expand on MusicTalk's functionality. Some improvements I would consider:

 - Allowing users to follow and send each other music to review
 - Adding the option to connect your Spotify account so users can access their playlist
 - Making full fledged, customizable user profiles
 - Adding filtering options for search and reviews
 - Expand the raiting feature to encorporate averages and percantages











