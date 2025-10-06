import Helper from "../../utilities/helper.js";
import VariableRepository from "../variables/variable.repository.js";
import BucketRepository from "./bucket.repository.js";

export default class BucketController {

    static async list(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [], extra: {} };
        try {

            const srvRes = await BucketRepository.list(req.query, req.query.page, req.query.limit);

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

    static async save(req, res) {
        const response = { status: false, data: null, message: "Failed to upload image", error: [] };
        try {
            const { images } = req.files;

            const variables = await VariableRepository.details();
            let imageId = variables.data.imageId;

            images.forEach(elem => {
                imageId = Helper.createDocKey(imageId);
                elem.imageId = imageId;
            });

            //Updating the image id
            await VariableRepository.save({ imageId: imageId });

            const srvRes = await BucketRepository.save(images);
            if (srvRes.status) {
                response.status = true;
                response.message = "Image uploaded";
                response.data = srvRes.data;
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err)
            return res.status(500).json(response)
        }
    }

    static async delete(req, res) {
        const response = { status: false, data: null, message: "Failed to upload image", error: [] };
        try {
            const { id } = req.params;

            const srvRes = await BucketRepository.delete({ _id: id });
            if (srvRes.status) {
                response.status = true;
                response.message = "Image deleted";
                response.data = srvRes.data;
            }
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err)
            return res.status(500).json(response)
        }
    }
}