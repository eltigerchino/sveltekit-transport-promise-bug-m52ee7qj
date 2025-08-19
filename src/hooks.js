export const transport = {
  // Imagine this was something that actually needed a custom transport, e.g. luxon datetime etc
  date: {
    encode: (value) => value instanceof Date && value.toISOString(),
    decode: (value) => new Date(value),
  },
};
