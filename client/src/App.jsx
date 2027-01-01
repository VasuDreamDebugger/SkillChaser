import AllRoutes from "./Routes";
import { useMatch } from "react-router-dom";
import NavBar from "./components/Student/NavBar";
import { Toaster } from "react-hot-toast";
const App = () => {
  const isEducator = useMatch("/educator/*");

  // Ping server on app mount to verify client-server connectivity during development

  return (
    <div className="min-h-screen bg-white text-default">
      <Toaster />
      {!isEducator ? <NavBar /> : ""}
      <AllRoutes />
    </div>
  );
};

export default App;
