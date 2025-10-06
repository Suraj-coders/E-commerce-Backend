import express from 'express';
import { customerRouter } from './features/customer/customer.route.js';
import { adminRouter } from './features/admin/admin.route.js';
import { bucketRouter } from './features/bucket/bucket.route.js';
import { categoryRouter } from './features/category/category.route.js';
import { addressRouter } from './features/address/address.route.js';
import { productRouter } from './features/product/product.route.js';
import { wishlistRouter } from './features/wishlist/wishlist.route.js';
import { cartRouter } from './features/cart/cart.route.js';
import { orderRouter } from './features/order/order.route.js';
import { reviewRouter } from './features/review.js/review.route.js';
import { attributeRouter } from './features/attribute/attribute.route.js';

export const appRouter = express.Router();

appRouter.use('/admin', adminRouter);
appRouter.use('/customer', customerRouter);
appRouter.use('/bucket', bucketRouter);
appRouter.use('/category', categoryRouter);
appRouter.use('/address', addressRouter);
appRouter.use('/product', productRouter);
appRouter.use('/wishlist', wishlistRouter);
appRouter.use('/cart', cartRouter);
appRouter.use('/order', orderRouter);
appRouter.use('/review', reviewRouter);
appRouter.use('/attribute', attributeRouter);