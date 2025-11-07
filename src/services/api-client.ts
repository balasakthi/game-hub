import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "ef36ccffa2544a9096a2cefdbbf89d19",
  },
});
