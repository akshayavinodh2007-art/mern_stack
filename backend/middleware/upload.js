import path from 'path';
import multer from 'multer';

const storage=multer.memoryStorage();

/*const storage = multer.diskStorage({

    destination: 'uploads/',

    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }

});*/

// Allow only image formats
const fileFilter = (req, file, cb) => {

    const allowed = ['image/jpeg', 'image/png', 'image/gif'];

    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    }
    else {
        cb(new Error('Invalid file type'), false);
    }
};

// Configure multer
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 1024 * 1024 * 2
    }
});

export default upload;
