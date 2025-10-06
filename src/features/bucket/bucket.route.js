import express from 'express';
import BucketValidation from './bucket.middleware.js';
import BucketController from './bucket.controller.js';

export const bucketRouter = express.Router();

bucketRouter.get('/list', BucketController.list);
bucketRouter.post('/save', BucketValidation.save, BucketController.save);
bucketRouter.delete('/delete-image/:id', BucketController.delete);