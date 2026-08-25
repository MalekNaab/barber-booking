const {
  verifyAdminToken,
} = require("../services/authService");


function requireAdmin(
  req,
  res,
  next
) {

  const authHeader =
    req.headers.authorization;


  if (
    !authHeader ||
    !authHeader.startsWith(
      "Bearer "
    )
  ) {

    return res.status(401).json({
      success: false,
      message:
        "Admin authentication required.",
    });
  }


  const token =
    authHeader.substring(7);


  try {

    const decoded =
      verifyAdminToken(
        token
      );


    if (
      decoded.role !== "admin"
    ) {

      return res.status(403).json({
        success: false,
        message:
          "Admin access required.",
      });
    }


    req.admin =
      decoded;


    next();


  } catch (error) {

    return res.status(401).json({
      success: false,
      message:
        "Admin session is invalid or expired.",
    });
  }
}


module.exports = {
  requireAdmin,
};
