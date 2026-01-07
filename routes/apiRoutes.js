import express from "express";

import { getDataByPathParams } from "../controllers/getDataByPathParams.js";
import { getDataByQueryParams } from "../controllers/getDataByQueryParams.js";

export const apiRouter = express.Router()

apiRouter.get("/", getDataByQueryParams)
apiRouter.get("/:field/:term", getDataByPathParams)