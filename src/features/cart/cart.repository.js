import Helper from "../../utilities/helper.js";
import CartModel from "./cart.schema.js";

export default class CartRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null, extra: {} };
            const docData = data._id ? await CartModel.findById(data._id) : new CartModel();
            docData.customerId = data.customerId ? data.customerId : null;
            docData.product = data.product ? data.product : null;
            docData.quantity = data.quantity ? data.quantity : null;
            docData.variant = data.variant ? data.variant : null;
            response.data = await docData.save();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async list(query = {}, page = 1, limit = 20, fetchAll = false) {
        try {

            const response = { status: false, data: null, extra: {} };

            const search = {
                customerId: query.customerId ? query.customerId : null,
                name: query.name ? { $regex: query.name, $options: 'i' } : "",
            };

            Helper.clearSearch(search);

            if (fetchAll) {
                response.data = await CartModel.find(query).populate('variant').populate('product');
            } else {
                response.data = await CartModel.find(search).populate({ path: 'product', populate: { path: 'images' } }).skip((Number(page) - 1) * Number(limit)).limit(limit).exec();
            }

            const totalFilteredData = await CartModel.find(search).countDocuments();
            const totalData = await CartModel.find().countDocuments();

            response.extra = {
                page,
                limit,
                totalFilteredData,
                totalData
            };

            response.status = true;
            return response;

        } catch (err) {
            throw err;
        }
    }

    static async delete(query = {}) {
        try {
            const response = { status: false, data: null };
            response.data = await CartModel.findOneAndDelete(query);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async bulkDelete(query = {}) {
        try {
            const response = { status: false, data: null };
            response.data = await CartModel.deleteMany(query);
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }


}