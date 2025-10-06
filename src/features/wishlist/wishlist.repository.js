import WishlistModel from "./wishlist.schema.js";
import Helper from "../../utilities/helper.js";

export default class WishlistRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null, extra: {} };
            const docData = data._id ? await WishlistModel.findById(data._id) : new WishlistModel();
            docData.customerId = data.customerId ? data.customerId : null;
            docData.product = data.product ? data.product : null;
            response.data = await docData.save();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async delete(query = {}) {
        try {
            const response = { status: false, data: null };
            response.data = await WishlistModel.findOneAndDelete(query);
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
                name: query.name ? { $regex: query.name, $options: 'i' } : "",
            };

            Helper.clearSearch(search);

            const data = await WishlistModel.find(search).populate({ path: 'product', populate: { path: 'images' } }).skip((Number(page) - 1) * Number(limit))
                .limit(limit)
                .exec();

            const totalFilteredData = await WishlistModel.find(search).countDocuments();
            const totalData = await WishlistModel.find().countDocuments();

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

    static async details(query = {}) {
        try {
            const response = { status: false, data: null, extra: {} };
            response.data = await WishlistModel.findOne(query);
            response.status = true;
            return response;
        } catch (err) {
            throw err
        }
    }
}
