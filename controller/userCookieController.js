const cookieSet = (req, res) => {
  res.cookie("user", "john");
  res.json({
    message: "Cookie set successfully",
    cookie: "user=john",
  });
};

module.exports = {
  cookieSet,
};
