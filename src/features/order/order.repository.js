import Helper from "../../utilities/helper.js";
import OrderModel from "./order.schema.js";

export default class OrderRepository {
    // const obj = { customerId, products: cartData, totalAmount, shippingAddress, paymentMethod, };

    static async save(data) {
        try {
            const response = { status: false, data: null, extra: {} };
            const docData = data._id ? await OrderModel.findById(data._id) : new OrderModel();

            docData.customerId = data.customerId ? data.customerId : null;
            docData.products = data.products ? data.products : [];
            docData.totalAmount = data.totalAmount ? data.totalAmount : 0;
            docData.shippingAddress = data.shippingAddress ? data.shippingAddress : null;
            docData.paymentMethod = data.paymentMethod ? data.paymentMethod : null;

            response.data = await docData.save();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async list(query = {}, page = 1, limit = 20) {
        try {
            const response = { status: false, data: null, extra: {} };

            const search = {
                customerId: query.customerId ? query.customerId : null,
            };

            Helper.clearSearch(search);

            const data = await OrderModel.find(search).skip((Number(page) - 1) * Number(limit)).limit(limit).exec();

            const totalFilteredData = await OrderModel.find(search).countDocuments();
            const totalData = await OrderModel.find().countDocuments();

            response.extra = {
                page,
                limit,
                totalFilteredData,
                totalData
            };

            response.data = data;
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async overview() {
        try {
            const response = { status: false, data: null };

            const totalOrders = await OrderModel.find().countDocuments();
            const processingOrders = await OrderModel.find({ status: "Processing" }).countDocuments();
            const shippedOrders = await OrderModel.find({ status: "Shipped" }).countDocuments();
            const deliveredOrders = await OrderModel.find({ status: "Delivered" }).countDocuments();
            const cancelledOrders = await OrderModel.find({ status: "Cancelled" }).countDocuments();
            const refundOrders = await OrderModel.find({ status: "Refund" }).countDocuments();
            const replacedOrders = await OrderModel.find({ status: "Replaced" }).countDocuments();
            const onlineOrders = await OrderModel.find({ paymentMethod: "Online" }).countDocuments();
            const cashOnDeliveryOrders = await OrderModel.find({ paymentMethod: "Cash on Delivery" }).countDocuments();
            const totalSales = await OrderModel.aggregate([{ $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalDeliveredSales = await OrderModel.aggregate([{ $match: { status: "Delivered" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalProcessedSales = await OrderModel.aggregate([{ $match: { status: "Processing" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalShippedSales = await OrderModel.aggregate([{ $match: { status: "Shipped" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalCancelledSales = await OrderModel.aggregate([{ $match: { status: "Cancelled" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalRefundSales = await OrderModel.aggregate([{ $match: { status: "Refund" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalReplacedSales = await OrderModel.aggregate([{ $match: { status: "Replaced" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalPrepaidSales = await OrderModel.aggregate([{ $match: { paymentMethod: "Online" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);
            const totalCashOnDeliverySales = await OrderModel.aggregate([{ $match: { paymentMethod: "Cash on Delivery" } }, { $group: { _id: null, totalAmount: { $sum: '$totalAmount' } } }]);

            response.data = {
                totalOrders,
                processingOrders,
                shippedOrders,
                deliveredOrders,
                cancelledOrders,
                refundOrders,
                replacedOrders,
                onlineOrders,
                cashOnDeliveryOrders,
                totalSales: totalSales[0]?.totalAmount ? totalSales[0]?.totalAmount : 0,
                totalDeliveredSales: totalDeliveredSales[0]?.totalAmount ? totalDeliveredSales[0]?.totalAmount : 0,
                totalProcessedSales: totalProcessedSales[0]?.totalAmount ? totalProcessedSales[0]?.totalAmount : 0,
                totalShippedSales: totalShippedSales[0]?.totalAmount ? totalShippedSales[0]?.totalAmount : 0,
                totalCancelledSales: totalCancelledSales[0]?.totalAmount ? totalCancelledSales[0]?.totalAmount : 0,
                totalRefundSales: totalRefundSales[0]?.totalAmount ? totalRefundSales[0]?.totalAmount : 0,
                totalReplacedSales: totalReplacedSales[0]?.totalAmount ? totalReplacedSales[0]?.totalAmount : 0,
                totalPrepaidSales: totalPrepaidSales[0]?.totalAmount ? totalPrepaidSales[0]?.totalAmount : 0,
                totalCashOnDeliverySales: totalCashOnDeliverySales[0]?.totalAmount ? totalCashOnDeliverySales[0]?.totalAmount : 0,
            };

            response.status = true;
            return response;

        } catch (err) {
            throw err;
        }

    }

}
