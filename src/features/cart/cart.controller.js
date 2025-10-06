import CartRepository from "./cart.repository.js";

export default class CartController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { _id, product, quantity, variant } = req.body;
            const { customerId } = req;
            const obj = { _id, product, quantity, variant, customerId };
            const srvRes = await CartRepository.save(obj);
            if (srvRes.status) {
                response.status = true;
                response.message = _id ? "Cart updated" : "Added to cart";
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

            const srvRes = await CartRepository.list({ customerId: req.customerId }, req.query.page, req.query.limit);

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

    static async delete(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await CartRepository.delete({ _id: req.params.id });

            if (srvRes.status) {
                response.status = true;
                response.data = { _id: srvRes.data._id };
                response.message = "Removed from cart"
            }
            return res.json(response);

        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }
}