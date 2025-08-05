# Spotify Favorites Playlist Generator

> **Note:** This project is under construction. There is no beta version available yet.

This project is an API that allows you to generate a Spotify playlist from your favorite tracks using the Spotify Web API.

## Features
- Authenticate with your Spotify account
- Generate a playlist from your favorite tracks
- Uses Node.js and the Spotify API

## Prerequisites
- Node.js (v22 or higher recommended)
- A Spotify Developer account

## Setup
1. Clone the repository:
   ```sh
   git clone https://github.com/yourusername/Spotify-Favorites-PlaylistGen.git
   cd Spotify-Favorites-PlaylistGen
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Create a `.env` file in the root directory and add your Spotify credentials:
   ```env
   SPOTIFY_CLIENT_ID=your_spotify_client_id
   SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
   SPOTIFY_REDIRECT_CALLBACK_URL=your_redirect_uri
   SPOTIFY_USER_SCOPE=spotify_user_scopes
   ```

## Usage
- Run the backend server (example):
  ```sh
  node src/backend.js
  ```
- Follow the authentication flow to connect your Spotify account.
- The app will generate a playlist from your favorite tracks.

## Project Structure
- `src/spotify.js`: Handles Spotify API authentication and requests
- `src/backend.js`: Backend server logic
- `example.js`: Example usage

## License
GPL 3.0 or later
