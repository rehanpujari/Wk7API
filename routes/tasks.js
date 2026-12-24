import { Router } from "express";
import tasks from "../controllers/tasks.js";

const router = Router();

router.route("/").get(tasks.list).post(tasks.create);
router.route("/:id").get(tasks.show).patch(tasks.update).delete(tasks.remove);

export default router;
