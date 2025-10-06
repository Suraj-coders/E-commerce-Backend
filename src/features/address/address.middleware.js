import Validation from "../../utilities/form-validation2.js";

export default class AddressValidation {


    static async save(req, res, next) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {

            const { address, city, state, pinCode, country, label } = req.body;
            let validationResult = true;

            const validation = [
                Validation.validateInputText(address, "Address", 500, true),
                Validation.validatePincode(pinCode, true),
                Validation.validateName(city, "City name", true),
                Validation.validateName(state, "State name", true),
                Validation.validateName(country, "Country name", true),
                Validation.validateName(label, "Label", true),
            ];

            validation.forEach((elem) => {
                if (!elem.status) {
                    response.error.push(elem.message);
                    validationResult = false;
                }
            });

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