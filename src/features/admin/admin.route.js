import express from 'express';
import AdminController from './admin.controller.js';
import AdminValidation from './admin.middleware.js';

export const adminRouter = express.Router();

adminRouter.post('/save', AdminValidation.save, AdminController.save);
adminRouter.post('/login', AdminValidation.login, AdminController.login);


