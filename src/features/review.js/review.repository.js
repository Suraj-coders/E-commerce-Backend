import mongoose from "mongoose";
import ReviewModel from "./review.schema.js";

export default class ReviewRepository {

    static async save(data) {
        try {
            const response = { status: false, data: null, extra: {} };
            const docData = data._id ? await ReviewModel.findById(data._id) : new ReviewModel();
            docData.customerId = data.customerId ? data.customerId : null;
            docData.product = data.product ? data.product : null;
            docData.rating = data.rating ? data.rating : null;
            docData.comment = data.comment ? data.comment : null;
            response.data = await docData.save();
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }
    }

    static async calculate(query = {}) {
        try {
            const response = { status: false, data: null };

            const data = await ReviewModel.aggregate([
                { $match: { product: new mongoose.Types.ObjectId(query.product) } },
                {
                    $group: {
                        _id: null,
                        ratings: { $avg: '$rating' },
                        reviewsCount: { $sum: 1 }
                    }
                }
            ])

            response.data = { ratings: data[0]?.ratings ? data[0].ratings : 0, reviewsCount: data[0].reviewsCount }
            response.status = true;
            return response;

        } catch (err) {
            throw err;
        }
    }

    static async overview() {
        try {
            const response = { status: false, data: null };
            const totalReviews = await ReviewModel.find().countDocuments();
            const data = await ReviewModel.aggregate([{ $group: { _id: null, ratings: { $avg: '$rating' }, reviewsCount: { $sum: 1 } } }])


            response.data = { ratings: data[0]?.ratings ? data[0].ratings : 0, totalReviews };
            response.status = true;
            return response;
        } catch (err) {
            throw err;
        }

    }


}
