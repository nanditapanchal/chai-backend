import { v2 as cloudinary } from "cloudinary";
import fs from "fs"; // for deleting local files after upload
import path from "path"; // for resolving file paths

const uploadOnCloudinary = async (localFilePath) => {

    // CONFIGURE HERE (after env is loaded)
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    console.log("Cloudinary Config:",
        process.env.CLOUDINARY_CLOUD_NAME,
        process.env.CLOUDINARY_API_KEY ? "KEY OK" : "KEY MISSING",
        process.env.CLOUDINARY_API_SECRET ? "SECRET OK" : "SECRET MISSING"
    );

    try {
        if (!localFilePath) return null;

        const absolutePath = path.resolve(localFilePath).replace(/\\/g, "/"); // resolve to absolute path and replace backslashes with forward slashes for Windows compatibility

        console.log("Uploading file to Cloudinary from path:", absolutePath);

        if (!fs.existsSync(absolutePath)) { // Check if file exists before attempting upload
            throw new Error("File does not exist: " + absolutePath);
        }

        const response = await cloudinary.uploader.upload(absolutePath, {  // Upload file to Cloudinary
            resource_type: "auto",
        });

        fs.unlinkSync(absolutePath); // Delete local file after successful upload

        console.log("✅ Uploaded:", response.secure_url);

        return response;

    } catch (error) {
        console.error("Cloudinary Upload Error:", error.message);
        if (localFilePath && fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
        return null;
    }
};

export { uploadOnCloudinary };