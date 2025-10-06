import express from 'express';
import CustomerValidation from '../customer/customer.middleware.js';
import ReviewController from './review.controller.js';


export const reviewRouter = express.Router();

reviewRouter.post('/save', CustomerValidation.jwtAuthoriser, ReviewController.save);
reviewRouter.get('/overview', ReviewController.overview);
