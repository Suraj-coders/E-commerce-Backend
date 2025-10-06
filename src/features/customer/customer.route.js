import express from 'express';
import CustomerValidation from './customer.middleware.js';
import CustomerController from './customer.controller.js';

export const customerRouter = express.Router();

/** */
customerRouter.post('/save', CustomerValidation.save, CustomerController.save);
customerRouter.post('/login', CustomerValidation.login, CustomerController.login);

/** */
customerRouter.get('/overview', CustomerController.overview)