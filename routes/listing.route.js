import express from "express";
import { getList } from "../controllers/getList.controller.js";

const router = express.Router();

router.get("/listings", getList);

export default router;