import 'dotenv/config';

export default {
  expo: {
    name: "FrontEndPothole",
    slug: "frontendpothole",
    extra: {
      BASE_URL: process.env.BASE_URL,
    },
  },
};
