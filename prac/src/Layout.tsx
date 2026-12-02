import { NavLink, Outlet } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getPayload } from "./session";

const Layout = () => {
  const payload = getPayload();

  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  return (
    <div>
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <nav className="flex gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  buttonVariants({
                    variant: isActive ? "default" : "ghost",
                    size: "sm",
                  })
                )
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/users"
              className={({ isActive }) =>
                cn(
                  buttonVariants({
                    variant: isActive ? "default" : "ghost",
                    size: "sm",
                  })
                )
              }
            >
              Users
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <span className="text-sm">
              {payload?.name}
              {payload?.role && (
                <span className="ml-2 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
                  {payload.role}
                </span>
              )}
            </span>
            <Button size="sm" variant="destructive" onClick={logout}>
              Баромад
            </Button>
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default Layout;