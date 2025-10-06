
import Validation from "../../utilities/form-validation2.js";


export default class CartValidation {

    static async save(req, res, next) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {

            const { product, quantity } = req.body;
            let validationResult = true;

            const validation = [
                Validation.validateName(name, "Category name", true),
                Validation.validateMongoDBId(parent, "Parent Category", false),
                Validation.validateMongoDBId(img, "Image", true),
                Validation.validateInputText(description, "Description", 500, true),
            ];

            validation.forEach((elem) => {
                if (!elem.status) {
                    response.error.push(elem.message);
                    validationResult = false;
                }
            });

            if (Validation.validateMongoDBId(parent, "Parent Category", false).status && parent && parent.trim()) {
                const isParentPresent = await CategoryRepository.details({ _id: parent });
                if (!isParentPresent.data) {
                    response.error.push("Parent category not found");
                    validationResult = false;
                }
            }

            if (Validation.validateMongoDBId(img, "Image", true).status) {
                const isImagePresent = await BucketRepository.details({ _id: img });
                if (!isImagePresent.data) {
                    response.error.push("Image not found");
                    validationResult = false;
                }
            }

            const isCategoryPresent = await CategoryRepository.details({ name });

            if (isCategoryPresent.data && !_id) {
                response.error.push("Category already present");
                validationResult = false;
            }

            if (validationResult) {
                return next();
            }

            response.message = response.error[0];
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err)
            return res.status(500).json(response)
        }
    }
}