import express from 'express';
import CategoryController from './category.controller.js';
import { validate } from './category.middleware.js';

export const categoryRouter = express.Router();

/** */
categoryRouter.post('/save', validate.save, CategoryController.save);
categoryRouter.get('/list', CategoryController.list);
categoryRouter.put('/delete', validate.delete, CategoryController.delete);
categoryRouter.get('/details/:category_id', CategoryController.details);

/** */
categoryRouter.put('/toggle/status', validate.toggleStatus, CategoryController.toggleStatus);
categoryRouter.put('/toggle/featured', validate.toggleFeatured, CategoryController.toggleFeatured);

/** */
categoryRouter.get('/overview', CategoryController.overview);

