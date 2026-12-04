import { VALID_EXTENCION } from "../../../utils/enums.js";
import { getMimeType } from "../../../utils/functions.js";

type File = {
    /** Field name specified in the form */
    fieldname: string;
    /** Name of the file on the user's computer */
    originalname: string;
    /** Encoding type of the file */
    encoding: string;
    /** Mime type of the file */
    mimetype: string;
    /** Size of the file in bytes */
    size: number;
    /** The folder to which the file has been saved (DiskStorage) */
    destination: string;
    /** The name of the file within the destination (DiskStorage) */
    filename: string;
    /** Location of the uploaded file (DiskStorage) */
    path: string;
    /** A Buffer of the entire file (MemoryStorage) */
    buffer: Buffer;
}

export const FILE_FILTER = (
    req: Request, 
    file: File, 
    callback: (error: Error | null, acceptFile: boolean) => void
): void => {
    
    if (!file) {
        callback(new Error('Empty File'), false);
        return;
    }

    const extencion = getMimeType(file.mimetype);
    const validExtencion = Object.values(VALID_EXTENCION);

    if(!validExtencion.includes(extencion as VALID_EXTENCION)) {
        callback(new Error('No accepted File'), false);
        return;
    }

    callback(null, true);

}