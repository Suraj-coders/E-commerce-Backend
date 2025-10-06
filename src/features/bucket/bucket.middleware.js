import Validation from "../../utilities/form-validation2.js";
import Helper from "../../utilities/helper.js";
import VariableRepository from "../variables/variable.repository.js";

export default class BucketValidation {

    static async save(req, res, next) {
        const response = { status: false, data: null, message: "Failed to upload image", error: [] };

        const { images } = req?.files

        let validationResult = true;

        const validation = [
            Validation.validateImage(images, true)
        ]

        validation.forEach((elem) => {
            if (!elem.status) {
                response.error.push(elem.message);
                validationResult = false;
            }
        });

        if (validationResult) {
            req.files.images = images.map((elem) => {
                return {
                    altName: elem.name,
                    size: elem.size,
                    mimetype: elem.mimetype,
                    img: elem
                }
            })
            return next();
        }

        response.message = response.error[0];
        return res.json(response);
    }

}