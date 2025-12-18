import { Router } from "express";

import { healthcheck } from "../controllers/healthCheck.contoller";

const router = Router()

router.route("/").get(healthcheck)

export default routers