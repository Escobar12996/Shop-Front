import { Injectable } from '@angular/core';
import { FileBase64 } from '../main/pages/admin-module/components/models/models';

@Injectable({
  providedIn: 'root',
})
export class FilesServices {

  constructor() {}

  convertToBase64(file: File): Promise<FileBase64> {
    return new Promise((resolve, reject) => {
      if (file) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          const base64 = e.target.result;
          const mimeType = file.type; // Aquí capturas el tipo MIME del archivo

          const fileReturn: FileBase64 = {
            data: base64,
            type: mimeType
          };

          resolve(fileReturn);
        };
        reader.onerror = error => reject(error);

        reader.readAsDataURL(file);
      } else {
        reject("No file provided");
      }
    });
  }
}
