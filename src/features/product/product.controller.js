import VariantsRepository from "../variant/variant.repository.js";
import ProductRepository from "./product.repository.js";
import BucketRepository from "../bucket/bucket.repository.js";
import mongoose from "mongoose";

export default class ProductController {

    /** */
    static async save(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await ProductRepository.save(req.body);
            const { data: [first] } = await ProductRepository.list({ _id: srvRes.data._id });

            response.data = first;
            response.status = true;
            response.message = req.body._id ? "Product updated" : "Product saved";
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async details(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await ProductRepository.details({ _id: req.params.product_id, forEdit: req.query.forEdit });

            if (!req.query.forEdit) {
                const variants = await VariantsRepository.list({ productId: srvRes.data._id });
                srvRes.data.variants = variants.data;
            }

            response.status = true;
            response.message = "Data fetched";
            response.data = srvRes.data;
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async list(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [], extra: {} };
        try {
            const srvRes = await ProductRepository.list(req.query, req.query.page, req.query.limit);

            response.status = true;
            response.message = "Data fetched";
            response.data = srvRes.data;
            response.extra = srvRes.extra;
            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async delete(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            const proSrvRes = await ProductRepository.delete({ _id: req.body._id }, session);
            await VariantsRepository.bulkDelete({ productId: req.body._id }, session);
            await BucketRepository.bulkDelete(proSrvRes.data.images, session);

            await session.commitTransaction();
            session.endSession();

            response.status = true;
            response.data = { _id: req.body._id };
            response.message = "Product deleted";
            return res.json(response);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    /** */
    static async toggleStatus(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await ProductRepository.toggleStatus({ _id: req.body.productId }, { status: req.body.status });

            response.status = true;
            response.data = { _id: srvRes.data._id, status: srvRes.data.status }
            response.message = `Product status changed to ${req.body.status ? "Active" : "Inactive"}`;

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async toggleFeatured(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const { productId, featured } = req.body;
            const srvRes = await ProductRepository.toggleFeatured({ _id: productId }, { featured: featured });

            response.status = true;
            response.data = { _id: srvRes.data._id, featured: srvRes.data.featured }
            response.message = `Featured status changed ${featured ? "Featured" : "Unfeatured"}`;

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    /** */
    static async saveImage(req, res) {
        const response = { status: false, data: null, message: "Failed to upload image", error: [] };
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            const bucSrvRes = await BucketRepository.save(req.files.image, session);
            await ProductRepository.pushImage(req.body.productId, bucSrvRes.data._id, session);
            if (req.body.variantId) await VariantsRepository.pushImage(req.body.variantId, bucSrvRes.data._id, session);

            await session.commitTransaction();
            session.endSession();

            const { data: [first] } = await BucketRepository.list({ _id: bucSrvRes.data._id });

            response.status = true;
            response.data = first;
            response.message = "Image saved";
            return res.json(response);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async deleteImage(req, res) {
        const response = { status: false, data: null, message: "Failed to delete image", error: [] };
        const session = await mongoose.startSession();
        session.startTransaction();

        try {

            const bucSrvRes = await BucketRepository.delete({ _id: req.body.imageId }, session);
            await ProductRepository.pullImage(req.body.productId, req.body.imageId, session);
            if (req.body.variantId) await VariantsRepository.pullImage(req.body.variantId, req.body.imageId, session);

            await session.commitTransaction();
            session.endSession();

            response.status = true;
            response.data = { _id: bucSrvRes.data._id };
            response.message = "Image deleted";

            return res.json(response);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async imageList(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {

            let srvRes = null;

            if (mongoose.Types.ObjectId.isValid(req.query.productId)) srvRes = await ProductRepository.details({ _id: req.query.productId });
            if (mongoose.Types.ObjectId.isValid(req.query.variantId)) srvRes = await VariantsRepository.details({ _id: req.query.variantId });

            response.status = true;
            response.message = "Data fetched";
            response.data = srvRes.data?.images;

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    /** */
    static async saveVariant(req, res) {
        const response = { status: false, data: null, message: "Failed to upload variant", error: [] };
        try {

            const srvRes = await VariantsRepository.save(req.body);

            const { data: [first] } = await VariantsRepository.list({ _id: srvRes.data._id });

            response.status = true;
            response.data = first;
            response.message = req.body._id ? "Variant updated" : "Variant saved";

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async variantDetails(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {

            const srvRes = await VariantsRepository.details({ _id: req.params.variant_id, forEdit: req.query.forEdit });

            response.status = true;
            response.message = "Data fetched";
            response.data = srvRes.data;

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async variantsList(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [], extra: {} };
        try {
            const srvRes = await VariantsRepository.list(req.query, req.query.page, req.query.limit);

            response.status = true;
            response.message = "Data fetched";
            response.data = srvRes.data;
            response.extra = srvRes.extra;

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    static async deleteVariant(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        const session = await mongoose.startSession();
        session.startTransaction();
        try {
            const varSrvRes = await VariantsRepository.delete({ _id: req.body._id });
            await BucketRepository.bulkDelete(varSrvRes, session);

            await session.commitTransaction();
            session.endSession();

            response.status = true;
            response.data = { _id: req.body._id };
            response.message = "Variant deleted";

            return res.json(response);
        } catch (err) {
            await session.abortTransaction();
            session.endSession();
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }

    /** */
    static async overview(req, res) {
        const response = { status: false, data: null, message: "Request failed", error: [] };
        try {
            const srvRes = await ProductRepository.overview();

            response.status = true;
            response.message = "Data fetched";
            response.data = srvRes.data;

            return res.json(response);
        } catch (err) {
            console.log("ERROR =>", err);
            return res.status(500).json(response);
        }
    }


}

