
exports.loginAdmin = (req, res) => {
  const { email, password } = req.body;

  // Hardcoded credentials
  const adminEmail = "admin@gmail.com";
  const adminPassword = "123456";

  // Validate
  if (email === adminEmail && password === adminPassword) {
    res.status(200).json({ message: "Login successful" });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
};