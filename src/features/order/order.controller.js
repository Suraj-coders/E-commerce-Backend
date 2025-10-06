import CartRepository from "../cart/cart.repository.js";
import OrderRepository from "./order.repository.js";

export default class OrderController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { customerId } = req;
            const { shippingAddress, paymentMethod } = req.body;

            const cartData = await CartRepository.list({ customerId: customerId }, 0, 0, true);

            //Calculating the total amount
            let totalAmount = 0;
            cartData.data.forEach(elem => {
                if (elem.product.basePrice && elem.product.variants.length == 0) {
                    totalAmount = totalAmount + (elem.quantity * elem.product.basePrice);
                } else {
                    totalAmount = totalAmount + (elem.quantity * elem.variant.price)
                }
            });

            const products = cartData.data.map(elem => ({ product: elem?.product?._id, variant: elem?.variant?._id, quantity: elem.quantity }))

            const obj = { customerId, products, totalAmount, shippingAddress, paymentMethod, };

            const srvRes = await OrderRepository.save(obj);

            await CartRepository.bulkDelete({ customerId: customerId })

            if (srvRes.status) {
                response.status = true;
                response.message = "Order placed";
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

            const srvRes = await OrderRepository.list({ customerId: req.customerId }, req.query.page, req.query.limit);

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

    static async overview(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await OrderRepository.overview();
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