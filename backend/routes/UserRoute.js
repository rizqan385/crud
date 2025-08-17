import express from 'express';
import { getUsers } from '../controllers/UserController.js';

const router = express.Router();

router.get('/users', getUsers);

export default router;

// kaya nama file nya routes ini berfungsi sebagi rute url lari nya bakal kemana nah dsitu ada kode import yang kedua nah dia fungsi nya itu buat nunjukin jalan alur nya gini

// browser->routes->controller->model->database->ngebalikin ke browser(nah ini yang nama nya MVC) moga paham lah

// inti nya routes ini kaya peta di MVC