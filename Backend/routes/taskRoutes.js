
import express from "express";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected route
router.get("/", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Access granted to protected tasks route.",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    },
    tasks: []
  });
});

export default router;
