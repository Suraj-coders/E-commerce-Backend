import AddressRepository from "./address.repository.js";

export default class AddressController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { _id, address, city, state, pinCode, country, label } = req.body;
            const { customerId } = req;
            const obj = { _id, address, city, state, pinCode, country, label, customerId };
            const srvRes = await AddressRepository.save(obj);

            if (srvRes.status) {
                response.status = true;
                response.data = srvRes.data;
                response.message = _id ? "Address updated" : "Address saved";
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async details(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await AddressRepository.details({ _id: req.params.id });

            if (srvRes.status) {
                response.status = true;
                response.data = srvRes.data;
                response.message = "Data fetched"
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
            const srvRes = await AddressRepository.delete({ _id: req.params.id });

            if (srvRes.status) {
                response.status = true;
                response.data = srvRes.data;
                response.message = "Address deleted"
            }
            return res.json(response);

        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }

    }
}