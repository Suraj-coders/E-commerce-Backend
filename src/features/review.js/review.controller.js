import ProductRepository from "../product/product.repository.js";
import ReviewRepository from "./review.repository.js";

export default class ReviewController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { customerId } = req;
            const { product, rating, comment } = req.body;
            const obj = { product, rating, comment, customerId };

            const srvRes = await ReviewRepository.save(obj);
            const review = await ReviewRepository.calculate({ product });
            const productSrvRes = await ProductRepository.saveReview({ ...review.data, product })

            if (srvRes.status && review.status && productSrvRes.status) {
                response.status = true;
                response.message = "Review posted";
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async overview(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {

            const srvRes = await ReviewRepository.overview();
            if (srvRes.status) {
                response.status = true;
                response.message = "Data fetched";
                response.data = srvRes.data;
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

}