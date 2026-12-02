import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api";
import ProductDialog from "./ProductDialog";
import type { Product } from "./schema";
import { Button, buttonVariants } from "@/components/ui/button";

const Todos = () => {
  const [data, setData] = useState<Product[]>([]);
  const [dataTotalPages, setDataTotalPages] = useState<number>(5);
  const [dataLimit, setDataLimit] = useState<number>(5);
  const [dataPage, setDataPage] = useState<number>(1);

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | string | null>(null);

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

  async function delProduct(id: number | string) {
    if (!window.confirm("Нест карда шавад?")) return;
    try {
      await api.delete(`/products/${id}`);
      GetProducts();
    } catch (error) {
      console.error(error);
    }
  }

  function openAdd() {
    setEditId(null);
    setOpen(true);
  }

  function openEdit(id: number | string) {
    setEditId(id);
    setOpen(true);
  }

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  useEffect(() => {
    GetProducts();
  }, [dataPage, dataLimit]);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Products</h1>
        <div className="flex gap-3">
          <Button onClick={openAdd}>+ Add Product</Button>
          <Button variant="destructive" onClick={logout}>
            Баромад
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {data.map((e) => (
          <div
            key={e.id}
            className="rounded-2xl bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
              Id: {e.id}
            </span>
            <h2 className="mb-4 mt-3 text-lg font-semibold">{e.name}</h2>

            <div className="flex flex-wrap gap-2">
              <Link
                to={`/products/${e.id}`}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                View
              </Link>
              <Button size="sm" variant="outline" onClick={() => openEdit(e.id)}>
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => delProduct(e.id)}
              >
                Delete
              </Button>
            </div>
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

      <ProductDialog
        open={open}
        onOpenChange={setOpen}
        editId={editId}
        onSaved={GetProducts}
      />
    </div>
  );
};

export default Todos;