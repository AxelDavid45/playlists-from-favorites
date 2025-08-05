import undici from "undici";
import querystring from 'querystring'

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;

export async function createAccessToken({ code }) {
  // store redirect_uri env variable
  const redirect_uri = process.env.SPOTIFY_REDIRECT_CALLBACK_URL;

  const authOptions = {
    url: "https://accounts.spotify.com/api/token",
    form: {
      code: code,
      redirect_uri: redirect_uri,
      grant_type: "authorization_code",
    },
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization:
        "Basic " +
        new Buffer.from(client_id + ":" + client_secret).toString("base64"),
    },
  };

  try {
    const { statusCode, body } = await undici.request(authOptions.url, {
      method: 'POST',
      body: querystring.encode(authOptions.form),
      headers: authOptions.headers,
    });

    console.log('statusCode', statusCode)

    if (statusCode === 200) {
      return await body.json();
    }
    return await body.text();
  } catch (error) {
    console.error(error);
    return {};
  }
}
