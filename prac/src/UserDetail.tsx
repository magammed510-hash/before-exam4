import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "./api";
import type { User } from "./schema";
import { buttonVariants } from "@/components/ui/button";

const UserDetail = () => {
  const { id } = useParams();
  const [item, setItem] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getById() {
    try {
      setLoading(true);
      setError("");
      const response = await api.get(`/users/${id}`);
      setItem(response.data.data ?? response.data);
    } catch (err) {
      setError("Корбар ёфт нашуд");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getById();
  }, [id]);

  return (
    <div className="mx-auto max-w-xl px-5 py-10">
      <Link
        to="/users"
        className={buttonVariants({ variant: "outline" }) + " mb-6"}
      >
        ← Бозгашт
      </Link>

      {loading && <p>Loading...</p>}
      {error && <p className="text-destructive">{error}</p>}

      {item && (
        <div className="rounded-2xl bg-card p-8 shadow-md">
          <span className="rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">
            Id: {item.id}
          </span>
          <h1 className="mt-4 text-3xl font-semibold">{item.name}</h1>

          <div className="mt-6 flex flex-col gap-3">
            <p>
              <span className="font-semibold">Email:</span> {item.email}
            </p>
            <p>
              <span className="font-semibold">Role:</span> {item.role}
            </p>
            <p>
              <span className="font-semibold">City:</span> {item.city}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetail;