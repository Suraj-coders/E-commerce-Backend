import express from 'express';
import CustomerValidation from '../customer/customer.middleware.js';
import CartValidation from './cart.middleware.js';
import CartController from './cart.controller.js';


export const cartRouter = express.Router();

cartRouter.post('/save', CustomerValidation.jwtAuthoriser, CartController.save);
cartRouter.get('/list', CustomerValidation.jwtAuthoriser, CartController.list);
cartRouter.delete('/:id', CustomerValidation.jwtAuthoriser, CartController.delete);

