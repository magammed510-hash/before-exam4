import { useEffect, useState } from "react";
import { api } from "./api";
import type { Product } from "./schema";
import { Button } from "@/components/ui/button";

const Todos = () => {
  const [data, setData] = useState<Product[]>([]);
  const [dataTotalPages, setDataTotalPages] = useState<number>(5);
  const [dataLimit, setDataLimit] = useState<number>(5);
  const [dataPage, setDataPage] = useState<number>(1);

  async function GetProducts() {
    try {
      const response = await api.get(
        `/products?page=${dataPage}&limit=${dataLimit}`
      );

      setData(response.data.data);
      setDataTotalPages(response.data.totalPages || 5);

      if (dataPage > (response.data.totalPages || 5)) {
        setDataPage(response.data.totalPages || 5);
      }
    } catch (error) {
      console.error("Хатогӣ ҳангоми гирифтани маълумот:", error);
    }
  }

  useEffect(() => {
    GetProducts();
  }, [dataPage, dataLimit]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <h1 className="mb-6 text-3xl font-semibold">Products</h1>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {data.map((e) => (
          <div
            key={e.id}
            className="rounded-2xl bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
              Id: {e.id}
            </span>
            <h2 className="mt-3 text-lg font-semibold">{e.name}</h2>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span>Дар як саҳифа:</span>
          <select
            className="rounded-lg border border-input bg-card px-3 py-2"
            onChange={(e) => {
              setDataLimit(Number(e.target.value));
              setDataPage(1);
            }}
            value={dataLimit}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {Array(dataTotalPages)
            .fill(0)
            .map((_, i) => i + 1)
            .map((e) => (
              <Button
                key={e}
                size="sm"
                variant={e === dataPage ? "default" : "outline"}
                onClick={() => setDataPage(e)}
              >
                {e}
              </Button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Todos;