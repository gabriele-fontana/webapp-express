function notFound(req, res, next) {
  res.status(404).json({
    error: "Not Found",
    message: "La rotta richiesta non esiste"
  });
}

module.exports = notFound;
