export const load = () => {
  return {
    now: Promise.resolve(new Date()),
  };
};
