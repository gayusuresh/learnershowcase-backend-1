import * as authService from "../services/authService.js";
export const login = (req, res) => {
  const { role, password } = req.body || {};
  const session = authService.login(role, password);
  session ? res.json(session) : res.status(401).json({ error: "Wrong role or password" });
};
