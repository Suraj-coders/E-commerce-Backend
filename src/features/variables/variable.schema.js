import mongoose from 'mongoose';

const variableSchema = new mongoose.Schema({
    productId: {
        type: String,
        default: "#PRO100"
    },
    variantId: {
        type: String,
        default: "#VAR100"
    },
    categoryId: {
        type: String,
        default: "#CAT100"
    },
    imageId: {
        type: String,
        default: "#IMG100"
    },
    orderId: {
        type: String,
        default: "#ODR100"
    }

}, { timestamps: true });

const VariableModel = mongoose.model('Variable', variableSchema);
export default VariableModel;
