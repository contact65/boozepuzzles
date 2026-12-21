export const getLeftDays = (getTime) => {
  const now = new Date();
  const getTimeDate = new Date(getTime);
  const diff = getTimeDate.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days;
};

export const getLeftMinutes = (getTime) => {
  const now = new Date();
  const getTimeDate = new Date(getTime);
  const diff = getTimeDate.getTime() - now.getTime();
  const minutes = Math.ceil(diff / (1000 * 60));
  return minutes;
};
