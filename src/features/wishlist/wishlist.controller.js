import WishlistRepository from "./wishlist.repository.js";

export default class WishlistController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { product } = req.body;
            const { customerId } = req;
            const obj = { product, customerId };
            const srvRes = await WishlistRepository.save(obj);
            if (srvRes.status) {
                response.status = true;
                response.message = "Added to wishlist";
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async delete(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await WishlistRepository.delete({ _id: req.params.id });

            if (srvRes.status) {
                response.status = true;
                response.data = { _id: srvRes.data._id };
                response.message = "Removed from wishlist"
            }
            return res.json(response);

        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async list(req, res) {

        const response = { status: false, data: null, message: "Request failed", error: [], extra: {} };
        try {

            req.query.customerId = req.customerId;
            const srvRes = await WishlistRepository.list(req.query, req.query.page, req.query.limit);

            if (srvRes.status) {
                response.status = true;
                response.message = "Data fetched";
                response.data = srvRes.data;
                response.extra = srvRes.extra;
            }

            return res.json(response);

        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

}