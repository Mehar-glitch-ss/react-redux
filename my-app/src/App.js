import "./App.css";

// import UserList from "./screens/UserList";
// import About from "./screens/About";
// import Contact from "./screens/Contact";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Register from "./screens/Register";
import UserList from "./screens/UserList";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Register />,
  },
  {
    path: "/user",
    element: <UserList />,
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
