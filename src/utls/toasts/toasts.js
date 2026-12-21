import toast from "react-hot-toast";

export const successToast = (message, id = 1) => {
  toast.success(message, {
    id: id,
  });
};
export const errorToast = (message = "Something went wrong!", id = 1) => {
  toast.error(message, {
    id: id,
  });
};
export const loadingToast = (message = "Loading...", id = 1) => {
  toast.loading(message, {
    id: id,
  });
};
