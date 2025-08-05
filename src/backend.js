import "dotenv/config";
import fastify from "fastify";
import querystring from "querystring";
import { createAccessToken } from "./spotify.js";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;

console.log("client_id", client_id, "client_secret", client_secret);

const redirect_uri = process.env.SPOTIFY_REDIRECT_CALLBACK_URL;

const app = fastify({ logger: true });

app.get("/login", function (request, reply) {
  var state = crypto.randomUUID();

  var scope = process.env.SPOTIFY_USER_SCOPE;

  reply.redirect(
    "https://accounts.spotify.com/authorize?" +
      querystring.encode({
        response_type: "code",
        client_id: client_id,
        scope: scope,
        redirect_uri: redirect_uri,
        state: state,
      })
  );
});

app.get("/callback", async function (request, reply) {
  var code = request.query.code || null;
  var state = request.query.state || null;

  if (state === null) {
    return reply.redirect(
      "/#" +
        querystring.stringify({
          error: "state_mismatch",
        })
    );
  }

  const userAccess = await createAccessToken({ code });

  // make request to
  reply.send(userAccess);
});

async function start() {
  try {
    await app.listen({ port: process.env.PORT ?? 5000 });
  } catch (error) {
    app.log.error(error, "Error starting server");
    process.exit(1);
  }
}

start();
