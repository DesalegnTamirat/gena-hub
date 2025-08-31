import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "dd38b7948a6c4c01bfcdc6262397d8d3",
  },
});

export interface FetchResponse<T> {
  count: number;
  results: T[];
}
