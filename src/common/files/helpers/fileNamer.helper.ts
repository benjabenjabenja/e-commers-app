import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { diskStorage } from 'multer';
// Utils
import { 
    DEFAULT_PRODUCTS_FOLDER, 
    DEFAULT_STATIC_FOLDER 
} from '../../../utils/consts.js';
import { getMimeType } from '../../../utils/functions.js';

export const FILE_NAMER = diskStorage({
    destination: (req, file, callback) => {
        const folder = join(process.cwd(), DEFAULT_STATIC_FOLDER, DEFAULT_PRODUCTS_FOLDER);
        mkdir(folder, { recursive: true })
        .then(() => callback(null, folder))
        .catch((error: Error) => callback(error, folder));
    },
    filename: (req, file, callback) => {
        const extension = getMimeType(file.mimetype);
        callback(null, `${randomUUID()}.${extension}`);
    },
});
