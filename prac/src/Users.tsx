import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "./api";
import UserDialog from "./UserDialog";
import { isAdmin } from "./session";
import type { User } from "./schema";
import { Button, buttonVariants } from "@/components/ui/button";

const Users = () => {
  const [data, setData] = useState<User[]>([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const admin = isAdmin();

  async function getUsers() {
    try {
      const response = await api.get("/users");
      setData(response.data.data ?? response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function delUser(id: number) {
    if (!window.confirm("Нест карда шавад?")) return;
    try {
      setMessage("");
      await api.delete(`/users/${id}`);
      getUsers();
    } catch (error: any) {
      if (error.response?.status === 403) {
        setMessage("Шумо иҷозати нест кардан надоред");
      } else {
        setMessage(error.response?.data?.message || "Хатогӣ рӯй дод");
      }
    }
  }

  function openAdd() {
    setEditId(null);
    setOpen(true);
  }

  function openEdit(id: number) {
    setEditId(id);
    setOpen(true);
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-5 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Users</h1>
        {admin && <Button onClick={openAdd}>+ Add User</Button>}
      </div>

      {message && (
        <p className="mb-4 rounded-lg bg-red-100 px-3 py-2 text-sm text-red-700">
          {message}
        </p>
      )}

      <div className="overflow-x-auto rounded-2xl bg-card shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary text-secondary-foreground">
            <tr>
              <th className="px-4 py-3">Id</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((e) => (
              <tr key={e.id} className="border-t">
                <td className="px-4 py-3">{e.id}</td>
                <td className="px-4 py-3 font-medium">{e.name}</td>
                <td className="px-4 py-3">{e.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={
                      e.role === "admin"
                        ? "rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700"
                        : "rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground"
                    }
                  >
                    {e.role}
                  </span>
                </td>
                <td className="px-4 py-3">{e.city}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/users/${e.id}`}
                      className={buttonVariants({
                        variant: "secondary",
                        size: "sm",
                      })}
                    >
                      View
                    </Link>
                    {admin && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEdit(e.id)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => delUser(e.id)}
                        >
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <UserDialog
        open={open}
        onOpenChange={setOpen}
        editId={editId}
        onSaved={getUsers}
      />
    </div>
  );
};

export default Users;