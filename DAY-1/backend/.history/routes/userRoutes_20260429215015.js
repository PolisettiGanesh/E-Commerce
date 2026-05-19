/*
const express = require('express');
const route = express.Router();
*/


import {Router} from 'express';
import { signup,getAllUsers } from '../controller/userController.js';

const router = Router();
router.post('/signin',signup)
router.post('/signup',signup);

export default router;
