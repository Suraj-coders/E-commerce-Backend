import express from 'express';
import ProductController from './product.controller.js';
import { validate } from './product.middleware.js';

export const productRouter = express.Router();

/** */
productRouter.post('/save', validate.save, ProductController.save);
productRouter.get('/details/:product_id', ProductController.details);
productRouter.get('/list', ProductController.list);
productRouter.put('/delete', validate.delete, ProductController.delete);

/** */
productRouter.put('/toggle/status', validate.toggleStatus, ProductController.toggleStatus);
productRouter.put('/toggle/featured', validate.toggleFeatured, ProductController.toggleFeatured);

/** */
productRouter.put('/image/save', validate.saveImage, ProductController.saveImage);
productRouter.put('/image/delete', validate.deleteImage, ProductController.deleteImage);
productRouter.get('/image/list', ProductController.imageList);

/** */
productRouter.post('/variant/save', validate.saveVariant, ProductController.saveVariant);
productRouter.get('/variant/details/:variant_id', ProductController.variantDetails);
productRouter.get('/variant/list', ProductController.variantsList);
productRouter.put('/variant/delete', validate.deleteVariant, ProductController.deleteVariant);

/** */
productRouter.get('/overview', ProductController.overview);