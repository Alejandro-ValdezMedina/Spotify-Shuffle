

export function generateRandomString(length) {
    let result = '';
    while (result.length < length) {
        result += Math.random().toString(36).substring(2);
    }
    return result.substring(0, length);
}

export async function generateCodeChallenge(codeVerifier) {
    const msgBuffer = new TextEncoder().encode(codeVerifier);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const base64 = btoa(String.fromCharCode(...hashArray));
    return base64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

export function generateCodeVerifier() {
    return generateRandomString(128);
}

export function redirectToSpotifyAuth() {
    const codeVerifier = generateCodeVerifier();
    const codeChallenge = generateCodeChallenge(codeVerifier);
    
}

export function getAccessTokenFromCallback() {

}