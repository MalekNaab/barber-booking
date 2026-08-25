const { google } = require("googleapis");
const fs = require("fs");
const path = require("path");

const scopes = [
  "https://www.googleapis.com/auth/calendar",
];

let auth;


// ============================================================
// PRODUCTION
// ============================================================

if (
  process.env.GOOGLE_CLIENT_EMAIL &&
  process.env.GOOGLE_PRIVATE_KEY
) {

  auth = new google.auth.GoogleAuth({
    credentials: {
      client_email:
        process.env.GOOGLE_CLIENT_EMAIL,

      private_key:
        process.env.GOOGLE_PRIVATE_KEY.replace(
          /\\n/g,
          "\n"
        ),
    },

    scopes,
  });

}


// ============================================================
// LOCAL DEVELOPMENT
// ============================================================

else {

  const credentialsPath =
    path.join(
      __dirname,
      "../../google-service-account.json"
    );


  if (!fs.existsSync(credentialsPath)) {

    throw new Error(
      "Google Calendar credentials are missing."
    );

  }


  auth = new google.auth.GoogleAuth({
    keyFile:
      credentialsPath,

    scopes,
  });

}


const calendar =
  google.calendar({
    version: "v3",
    auth,
  });


module.exports =
  calendar;
