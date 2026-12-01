export const mainController = {
  index: {
    handler: async function (request, h) {
      return h.view("main", {
	      title: "Welcome to Playlist",
	      instanceId: process.env.INSTANCE_ID
      });
    },
  },
};
