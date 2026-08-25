const jwt = require("jsonwebtoken");

function createAdminToken() {

  if (!process.env.JWT_SECRET) {
    throw new Error(
      "JWT_SECRET is missing from .env"
    );
  }

  return jwt.sign(
    {
      role: "admin",
      email: process.env.ADMIN_EMAIL,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "8h",
    }
  );
}


function verifyAdminToken(token) {

  return jwt.verify(
    token,
    process.env.JWT_SECRET
  );
}


module.exports = {
  createAdminToken,
  verifyAdminToken,
};
