const cloudinary = require('../config/cloudinary')

const uploadCloudinary = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: "Please select a file" })
        }

        const { cloud_name, api_key, api_secret } = cloudinary.config()
        if (!cloud_name || !api_key || !api_secret) {
            const error = new Error(
                "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Backend/.env."
            )
            error.statusCode = 500
            throw error
        }

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { folder: "task-management" },
                (error, result) => {
                    if (error) {
                        return reject(error)
                    }
                    resolve(result)
                }
            )
            stream.end(req.file.buffer)
        })

        res.status(200).json({
            msg: "file uploaded successfully",
            imageUrl: result.secure_url,
            publicId: result.public_id
        })
    } catch (error) {
        next(error)
    }
}

module.exports = { uploadCloudinary }