import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router";
import logo from "../logo.svg";
import { routes } from "./routes";
import { Suspense } from "react";

const Navigation = () => {
  return (
    <Suspense fallback={<span>Loading...</span>}>
      <BrowserRouter>
        <div className="main-layout">
          <nav>
            <img src={logo} alt="React logo" />
            <ul>
              {routes.map(({ to, name }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) => (isActive ? "nav-active" : "")}
                  >
                    {name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <Routes>
            {routes.map(({ to, path, Component, subroutes }) => {
              if (subroutes && subroutes.length > 0) {
                return (
                  <Route key={to} path={path} element={<Component />}>
                    {subroutes.map(({path, Component}, indexx) => {
                      if(indexx === 0) {
                        return <Route key={path} index element={<Component />} />
                      } else {
                        return <Route key={path} path={path} element={<Component />} />
                      }
                    })}
                  </Route>
                );
              } else {
                return <Route key={to} path={path} element={<Component />} />;
              }
            })}

            <Route path="/*" element={<Navigate to={routes[0].to} replace />} />
          </Routes>
        </div>
      </BrowserRouter>
    </Suspense>
  );
};

export default Navigation;
