const {
  createAdminToken,
} = require("../services/authService");


function adminLogin(
  req,
  res
) {

  const {
    email,
    password,
  } = req.body;


  if (!email || !password) {

    return res.status(400).json({
      success: false,
      message:
        "Email and password are required.",
    });
  }


  const validEmail =
    email.trim().toLowerCase() ===
    String(
      process.env.ADMIN_EMAIL || ""
    )
      .trim()
      .toLowerCase();


  const validPassword =
    password ===
    process.env.ADMIN_PASSWORD;


  if (
    !validEmail ||
    !validPassword
  ) {

    return res.status(401).json({
      success: false,
      message:
        "Invalid admin credentials.",
    });
  }


  const token =
    createAdminToken();


  return res.json({
    success: true,

    message:
      "Admin login successful.",

    token,

    admin: {
      email:
        process.env.ADMIN_EMAIL,
    },
  });
}


module.exports = {
  adminLogin,
};
