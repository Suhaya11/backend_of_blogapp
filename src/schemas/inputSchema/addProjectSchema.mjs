export const addProjectInputSchema = {
  title: {
    isString: {
      errorMessage: "title of the post must be strint",
    },
  },
  details: {
    isString: { errorMessage: "details must be string" },
  },
  link: {
    isString: {
      errorMessage: "Link must be string",
    },
  },
};
