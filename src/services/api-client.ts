import axios, { AxiosRequestConfig } from "axios";

const fetchInstance = axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "dd38b7948a6c4c01bfcdc6262397d8d3",
  },
});

export interface FetchResponse<T> {
  count: number;
  results: T[];
  next: string | null
}

class APIClient<T> {
  endpoint: string;
  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }
  getAll = (config?: AxiosRequestConfig) =>
    fetchInstance.get<FetchResponse<T>>(this.endpoint, config).then((res) => res.data);
  get = (id: number | string) => {
    return fetchInstance.get<T>(this.endpoint + '/' + id).then(res => res.data)
  }
}

export default APIClient;