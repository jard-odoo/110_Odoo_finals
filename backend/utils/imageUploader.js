const multer = require('multer');
const path = require('path');
const fs = require('fs');

const imageMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];

function createUploader(uploadPath) {
    const uploadDir = uploadPath || path.join(__dirname, '..', 'uploads');
    if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, uploadDir);
        },
        filename: (req, file, cb) => {
            const uniqueName = Date.now() + '-' + file.originalname;
            cb(null, uniqueName);
        }
    });

    const fileFilter = (req, file, cb) => {
        if (imageMimeTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed (.jpg, .png, .gif)'), false);
        }
    };

    return multer({
        storage,
        limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
        fileFilter
    });
}

module.exports = createUploader;
