import { Router } from "express";
import { getHealth } from "../controllers/healthController.js";
import {
  getHomePage,
  getSignupPage,
  getLoginPage,
  getProfilePage,
  getAddBookPage,
} from "../controllers/pageController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getHomePage);
router.get("/health", getHealth);
router.get("/signup", getSignupPage);
router.get("/login", getLoginPage);
router.get("/profile", getProfilePage);
router.get("/add-book", getAddBookPage);

export default router;
