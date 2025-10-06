import express from 'express';
import AttributeController from './attribute.controller.js';

export const attributeRouter = express.Router();

/** */
attributeRouter.post('/save', AttributeController.save);
attributeRouter.get('/list', AttributeController.list);