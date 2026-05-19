// const express = require('express');
// const route = express.Router();

import {Router} from 'express';
import { signup,getAllUsers } from '../controller/userController.js';

const route = Router();
route.get('/get-all-users',getAllUsers);
route.post('/signup',signup);

export default router;
