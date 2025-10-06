import express from 'express';
import WishlistController from './wishlist.controller.js';
import WishlistValidation from './wishlist.middlware.js';
import CustomerValidation from '../customer/customer.middleware.js';


export const wishlistRouter = express.Router();

wishlistRouter.post('/save', CustomerValidation.jwtAuthoriser, WishlistValidation.save, WishlistController.save);
wishlistRouter.delete('/:id', CustomerValidation.jwtAuthoriser, WishlistController.delete);
wishlistRouter.get('/list', CustomerValidation.jwtAuthoriser, WishlistController.list);
