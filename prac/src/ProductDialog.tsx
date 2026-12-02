import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "./api";
import { productSchema, type ProductForm } from "./schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  editId: number | string | null;
  onSaved: () => void;
};

const ProductDialog = ({ open, onOpenChange, editId, onSaved }: Props) => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: "" },
  });

  async function getById(id: number | string) {
    try {
      setLoading(true);
      const response = await api.get(`/products/${id}`);
      const item = response.data.data ?? response.data;
      reset({ name: item.name });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!open) return;
    setServerError("");
    if (editId !== null) {
      getById(editId);
    } else {
      reset({ name: "" });
    }
  }, [open, editId]);

  async function onSubmit(values: ProductForm) {
    try {
      setServerError("");
      if (editId !== null) {
        await api.put(`/products/${editId}`, values);
      } else {
        await api.post("/products", values);
      }
      onOpenChange(false);
      onSaved();
    } catch (error: any) {
      setServerError(error.response?.data?.message || "Хатогӣ рӯй дод");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {editId !== null ? "Edit Product" : "Add Product"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Name"
              disabled={loading}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          {serverError && (
            <p className="rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">
              {serverError}
            </p>
          )}

          <div className="flex gap-3">
            <Button type="submit" className="flex-1" disabled={loading}>
              {editId !== null ? "Save" : "Add"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDialog;