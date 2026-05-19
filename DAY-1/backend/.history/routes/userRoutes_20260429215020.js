/*
const express = require('express');
const route = express.Router();
*/


import {Router} from 'express';
import { signup,getAllUsers, signin } from '../controller/userController.js';

const router = Router();
router.post('/signin',signin);
router.post('/signup',signup);

export default router;
