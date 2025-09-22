import "server-only";

export const getSecretKey = () => {
  if (process.env.MY_SECRET) {
    return process.env.MY_SECRET;
  }
  return new Promise((res) => {
    setTimeout(() => {
      res("FAJLA12323423");
    }, 500);
  });
};
