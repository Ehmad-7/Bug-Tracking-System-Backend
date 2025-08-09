const verifyCreatePermission = (req, res, next) => {
  const creator = req.user?.userType;
  const newUserType = req.body?.userType;

  if (!creator || !newUserType) {
    return res.status(400).json({ message: "Missing user info." });
  }

  if (newUserType === "superadmin") {
    return res
      .status(403)
      .json({ message: "Cannot create another superadmin." });
  }

  if (creator === "superadmin") {
    return next();
  }

  if (creator === "manager" && ["qa", "developer"].includes(newUserType)) {
    return next();
  }

  return res
    .status(403)
    .json({ message: "Not authorized to create this type of user." });
};

module.exports = verifyCreatePermission;
