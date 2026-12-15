const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "value";
    return res.status(409).json({ message: `${field} already exists` });
  }
  res.status(500).json({ message: "Something went wrong" });
};

module.exports = errorHandler;
