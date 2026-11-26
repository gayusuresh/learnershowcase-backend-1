import { Router } from "express";
import { resolveSection } from "../middleware/common.js";
import * as c from "../controllers/contentController.js";
const router = Router();
router.param("type", resolveSection);
router.get("/meta/courses", c.courses);
router.get("/:type", c.listPublic);
export default router;
