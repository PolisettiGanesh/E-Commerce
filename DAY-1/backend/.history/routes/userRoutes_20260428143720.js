/*
const express = require('express');
const route = express.Router();
*/


import {Router} from 'express';
import { signup,getAllUsers } from '../controller/userController.js';

const router = Router();
router.get('/get-all-users',getAllUsers);
router.post('/signup',signup);

export default router;
