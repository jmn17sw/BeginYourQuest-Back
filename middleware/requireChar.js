export default async function requireCharacater(req, res, next) {
  if (!req.character) return res.status(401).send("Unauthorized");
  next();
}
