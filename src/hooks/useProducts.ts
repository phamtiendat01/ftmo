import { useState, useEffect, useCallback } from "react";
import { mixGetV2 } from 'services/mixin';
type Query = {
  page: number;
  limit: number;
  "sort[]": string;
  search: string;
  category: string;
  status: string;
  site_id: number;
};

type Product = {
  // Khai báo các trường dữ liệu của product tại đây
  id: number;
  // ...
};

type State = {
  list: Product[];
  total: number;
};

const defaultQuery: Query = {
  page: 1,
  limit: 10,
  "sort[]": "id,desc",
  search: "",
  category: "",
  status: "",
  site_id: 343,
};

export function useProducts() {
  const [query, setQuery] = useState<Query>(defaultQuery);
  const [data, setData] = useState<State>({ list: [], total: 0 });

  const getListData = useCallback(async (q: Query) => {
    const res = await mixGetV2("/products", q);
    if (res && res.data) {
      setData({
        list: res.data.items,
        total: res.data.total,
      });
    }
  }, []);

  useEffect(() => {
    getListData(query);
  }, [query, getListData]);

  // Trả về state và hàm setQuery để component cha dùng
  return { ...data, query, setQuery };
}