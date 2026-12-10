# About the project
This app is a content manager for content creators posting across different social media sites. It works as a single place to view each of their accounts' metadata, along with the metadata of any videos they choose to enter. The app logs all of your entered accounts and videos into a database, and sorts them accordingly based on platform.

# Setup Instructions

## Install Packages
Run npm install in your terminal. This installs all necessary packages.

## Create and seed database
Edit seed.js if you wish to import custom data on start up, then run seed.js in your terminal. This creates and seeds the database.

## Start front end and server
Create two terminal tabs. In one terminal, run node --watch server.js. This starts the server. 
In the other terminal, run npm run dev. This starts the front end of the application.

# AI Disclosure
No LLM chatbots were used in the creation of this application. 
Github CoPilot was used for in line text suggestions when replacing variables or writing repetitive code (i.e. server fetches).

