import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "./api";
import { userSchema, type UserForm } from "./schema";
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
  editId: number | null;
  onSaved: () => void;
};

const emptyValues: UserForm = {
  name: "",
  email: "",
  role: "user",
  city: "",
  password: "",
};

const UserDialog = ({ open, onOpenChange, editId, onSaved }: Props) => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<UserForm>({
    resolver: zodResolver(userSchema),
    defaultValues: emptyValues,
  });

  async function getById(id: number) {
    try {
      setLoading(true);
      const response = await api.get(`/users/${id}`);
      const item = response.data.data ?? response.data;
      reset({
        name: item.name,
        email: item.email,
        role: item.role,
        city: item.city,
        password: "",
      });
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
      reset(emptyValues);
    }
  }, [open, editId]);

  async function onSubmit(values: UserForm) {
    if (editId === null && (!values.password || values.password.length < 4)) {
      setError("password", { message: "Парол бояд камаш 4 ҳарф бошад" });
      return;
    }

    const body = { ...values };
    if (!body.password) {
      delete body.password;
    }

    try {
      setServerError("");
      if (editId !== null) {
        await api.put(`/users/${editId}`, body);
      } else {
        await api.post("/users", body);
      }
      onOpenChange(false);
      onSaved();
    } catch (error: any) {
      if (error.response?.status === 403) {
        setServerError("Шумо иҷозат надоред, танҳо admin метавонад");
      } else {
        setServerError(error.response?.data?.message || "Хатогӣ рӯй дод");
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{editId !== null ? "Edit User" : "Add User"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" disabled={loading} {...register("name")} />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" disabled={loading} {...register("email")} />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="city">City</Label>
            <Input id="city" disabled={loading} {...register("city")} />
            {errors.city && (
              <p className="text-sm text-destructive">{errors.city.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="role">Role</Label>
            <select
              id="role"
              disabled={loading}
              className="h-10 rounded-lg border border-input bg-card px-3"
              {...register("role")}
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>

          {editId === null && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>
          )}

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

export default UserDialog;