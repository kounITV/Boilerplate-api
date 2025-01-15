import { Router } from "express";
import { authenticate } from "../../utils/jwt";
import { valResult } from "../../utils/validateResult";

import { userSchemaCreate } from "./validate";

import {
  createUserController,
  getAggregationUserController,
  getManyUserController,
  getOneUserController,
  updateUserEditAccountController,
} from "./controller";

const router = Router();

router.get("/user", authenticate, getManyUserController);
router.get("/user/:id", authenticate, getOneUserController);
router.post("/user", authenticate, userSchemaCreate, valResult, createUserController);
router.put(
  "/user/:id",
  authenticate,
  authenticate,
  valResult,
  updateUserEditAccountController,
);
router.get("/user-aggregation", authenticate, getAggregationUserController);

export default router;
