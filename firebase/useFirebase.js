import initFirebase from "./firebase.init";
import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";

//uplaod image to firebase
const uploadImage = (file, setImageUploading) => {
  initFirebase();
  const storage = getStorage();
  const currentDate = new Date();
  const timestamp = currentDate.getTime();
  const filename = `${timestamp}_${file.name}`;
  const imageRef = ref(storage, `/offerImages/${filename}`);

  return new Promise((resolve, reject) => {
    uploadBytes(imageRef, file)
      .then((snapshot) => {
        // Get the download URL of the uploaded image
        getDownloadURL(imageRef)
          .then((url) => {
            resolve(url);
            setImageUploading(false);
          })
          .catch((error) => {
            reject(error);
          });
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export default uploadImage;
