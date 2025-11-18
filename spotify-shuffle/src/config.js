export const SPOTIFY_CONFIG = {
    CLIENT_ID: '4a5229fe8689447b986f9507f3ff3788',
    REDIRECT_URI: 'http://127.0.0.1:5173/callback',
    AUTH_ENDPOINT: 'https://accounts.spotify.com/authorize',
    TOKEN_ENDPOINT: 'https://accounts.spotify.com/api/token',
    SCOPES: [
        'user-read-private',
        'user-read-email', 
        'playlist-read-private',
        'playlist-read-collaborative',
        'playlist-modify-public',
        'playlist-modify-private',
        'user-modify-playback-state',
        'user-read-playback-state'
    ]
};