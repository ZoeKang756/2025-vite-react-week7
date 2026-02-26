import { Outlet, Link, useSearchParams, useLocation } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import logo from "/images/1769653446695-1.jpg";

const { VITE_API_PATH, VITE_BASE_URL } = import.meta.env;

function FrontendLayout() {
  const [cartsCount, setCartsCount] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category");
  const location = useLocation();

  const handleCartChange = (data) => {
    setCartsCount(data);
    console.log(`購物車數量變更${data}`);
  };

  const getCart = async () => {
    try {
      const res = await axios.get(
        `${VITE_BASE_URL}/v2/api/${VITE_API_PATH}/cart`,
      );

      setCartsCount(res.data.data.carts.length);
    } catch (error) {
      console.error(error.response?.data);
    }
  };
  useEffect(() => {
    getCart();
  }, [cartsCount]);

  return (
    <div>
      <div className="container">
        <div className="d-flex flex-nowrap justify-content-between text-secondary py-2 ">
          <Link className="navbar-brand" to="/">
            <img src={logo} className="logo" alt="inod 日本精品服飾" />
          </Link>
          <div className="d-flex flex-nowrap align-items-center">
            <div>
              <i className="bi bi-search fs-5 me-1"></i>
            </div>

            <div>
              <Link
                className="text-secondary mx-2 text-decoration-none"
                to="/cart"
              >
                <i className="bi bi-cart fs-5 me-1"></i>
                <span className="badge bg-danger text-white">{cartsCount}</span>
              </Link>
            </div>
          </div>
        </div>
        <header>
          <div
            className="d-flex flex-nowrap justify-content-between text-secondary py-2 align-items-center rounded-top"
            style={{ backgroundColor: "#eadceb" }}
          >
            <nav className="navbar navbar-expand-lg">
              <div className="container-fluid">
                <button
                  className="navbar-toggler btn btn-primary"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasExample"
                  aria-controls="offcanvasExample"
                  style={{ border: "none" }}
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div id="topNavbar" className="collapse navbar-collapse">
                  <div className="navbar-nav">
                    <Link
                      className={`nav-link ${location.pathname === "/" && "active"}`}
                      to="/"
                    >
                      首頁
                    </Link>
                    <Link
                      className={`nav-link ${location.pathname === "/product" && !category && "active"}`}
                      to="/product"
                    >
                      所有商品
                    </Link>
                    <Link
                      className={`nav-link ${location.pathname === "/product" && category === "日本女裝" && "active"}`}
                      to="/product?category=日本女裝"
                    >
                      日本女裝
                    </Link>
                    <Link
                      className={`nav-link ${location.pathname === "/product" && category === "連線商品" && "active"}`}
                      to="/product?category=連線商品"
                    >
                      連線商品
                    </Link>
                    <Link
                      className={`nav-link ${location.pathname === "/product" && category === "鞋包配件" && "active"}`}
                      to="/product?category=鞋包配件"
                    >
                      鞋包配件
                    </Link>
                    <Link
                      className={`nav-link ${location.pathname === "/admin/login" && "active"}`}
                      to="/admin/product"
                    >
                      管理員登入
                    </Link>
                  </div>
                </div>
              </div>
            </nav>
            <div className="d-flex flex-nowrap align-items-center">
              <div>
                <Link
                  className="text-secondary mx-2 text-decoration-none px-3 rounded-pill py-1"
                  style={{ backgroundColor: "#FFF" }}
                >
                  <span>
                    <i className="bi bi-person fs-5"></i>登入/註冊
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </header>
        <main>
          <Outlet context={{ handleCartChange }}></Outlet>
        </main>
        <div
          className="offcanvas offcanvas-start"
          tabIndex="-1"
          id="offcanvasExample"
          aria-labelledby="offcanvasExampleLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasExampleLabel">
              INOD 精品服飾
            </h5>
            <button
              type="button"
              className="btn-close text-reset"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="offcanvas-body">
            <div className="navbar-nav">
              <Link
                className={`nav-link ${location.pathname === "/" && "active"}`}
                to="/"
              >
                首頁
              </Link>
              <Link
                className={`nav-link ${location.pathname === "/product" && !category && "active"}`}
                to="/product"
              >
                所有商品
              </Link>
              <Link
                className={`nav-link ${location.pathname === "/product" && category === "日本女裝" && "active"}`}
                to="/product?category=日本女裝"
              >
                日本女裝
              </Link>
              <Link
                className={`nav-link ${location.pathname === "/product" && category === "連線商品" && "active"}`}
                to="/product?category=連線商品"
              >
                連線商品
              </Link>
              <Link
                className={`nav-link ${location.pathname === "/product" && category === "鞋包配件" && "active"}`}
                to="/product?category=鞋包配件"
              >
                鞋包配件
              </Link>
              <Link
                className={`nav-link ${location.pathname === "/admin/login" && "active"}`}
                to="/admin/product"
              >
                管理員登入
              </Link>
            </div>
          </div>
        </div>
        <footer
          className="p-4 text-secondary rounded-top"
          style={{ backgroundColor: "#bfb3c2", color: "#785571" }}
        >
          <div className="d-flex justify-content-between align-items-start">
            <ul className="nav ">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  聯絡Inod
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  購物說明
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  最新消息
                </Link>
              </li>
            </ul>
            <div className="text-white"> © 2026 inod</div>
            <ul className="nav">
              <li className="nav-item">
                <Link className="nav-link" aria-current="page" to="/">
                  網站使用條款
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  隱私權政策
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  免責聲明
                </Link>
              </li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  );
}
export default FrontendLayout;
