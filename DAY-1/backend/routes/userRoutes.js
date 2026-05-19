/*
const express = require('express');
const route = express.Router();
*/


import {Router} from 'express';
import { signup, signin } from '../controllers/userController.js';

const router = Router();
router.post('/signin',signin);
router.post('/signup',signup);

export default router;
