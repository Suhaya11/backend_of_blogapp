export const contactInputSchema = {
  subject: {
    isString: {
      errorMessage: "subject must be string",
    },
  },
  message: {
    isString: {
      errorMessage: "Contacting message must be string",
    },
  },
};
