import AttributeRepository from "./attribute.repository.js";

export default class AttributeController {

    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { _id, name, values } = req.body;
            const obj = { _id, name, values };
            const srvRes = await AttributeRepository.save(obj);
            if (srvRes.status) {
                response.status = true;
                response.message = _id ? "Attribute updated" : "Attribute Created";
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
            const srvRes = await AttributeRepository.list(req.query, req.query.page, req.query.limit);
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