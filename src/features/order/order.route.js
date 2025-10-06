import express from 'express';
import CustomerValidation from '../customer/customer.middleware.js';
import OrderController from './order.controller.js';


export const orderRouter = express.Router();

/** */
orderRouter.post('/save', CustomerValidation.jwtAuthoriser, OrderController.save);
orderRouter.get('/list', CustomerValidation.jwtAuthoriser, OrderController.list);

/** */
orderRouter.get('/overview', OrderController.overview);
