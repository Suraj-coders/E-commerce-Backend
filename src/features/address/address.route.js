import express from "express";
import AddressController from "./address.controller.js";
import AddressValidation from "./address.middleware.js";
import CustomerValidation from "../customer/customer.middleware.js";

export const addressRouter = express.Router();

//Customer Routes
addressRouter.post('/customer/save', CustomerValidation.jwtAuthoriser, AddressValidation.save, AddressController.save);
addressRouter.get('/customer/:id', CustomerValidation.jwtAuthoriser, AddressController.details);  
addressRouter.delete('/customer/:id', CustomerValidation.jwtAuthoriser, AddressController.delete);