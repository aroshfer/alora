import { Router } from "express";
import { db, findUserById, toSafeUser } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
import { isNonEmptyString } from "../utils/validators.js";

const router = Router();
router.use(requireAuth);

router.get("/", (req, res) => {
  res.json({ user: req.user });
});

router.put("/", async (req, res) => {
  const user = findUserById(req.user.id);
  const { fullName, phone } = req.body ?? {};

  if (fullName !== undefined) {
    if (!isNonEmptyString(fullName, 100)) return res.status(400).json({ error: "Enter a valid name." });
    user.fullName = fullName.trim();
  }
  if (phone !== undefined) {
    if (typeof phone !== "string" || phone.length > 30) return res.status(400).json({ error: "Enter a valid phone number." });
    user.phone = phone.trim();
  }

  await db.write();
  res.json({ user: toSafeUser(user) });
});

export default router;
