const verifyUserType = (...allowedRoles) => {
  return (req, res, next) => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (user.userType === "superadmin") {
      return next();
    }

    if (!allowedRoles.includes(user.userType)) {
      return res.status(403).json({
        message: `Access denied: Only [${allowedRoles.join(", ")}] allowed`,
        userType: user.userType,
      });
    }

    next();
  };
};

module.exports = verifyUserType;
