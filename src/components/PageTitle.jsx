import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";

const pageTitles = [
  ["/", "Product Catalog"],
  ["/products/:id", "Product Detail"],
  ["/login", "Login"],
  ["/register", "Register"],
  ["/manage-products", "Manage Products"],
  ["/users", "User Directory"],
  ["/users/:id", "User Detail"],
];

function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const matchedPage = pageTitles.find(([path]) => matchPath(path, pathname));

    const title = matchedPage ? matchedPage[1] : "Page Not Found";

    document.title = `Nexxa | ${title}`;
  }, [pathname]);

  return null;
}

export default PageTitle;
