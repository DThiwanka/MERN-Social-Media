import express from "express";
import { login } from "../controllers/auth.js";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const router = express.Router();

router.post("/login", login);

export default router;
