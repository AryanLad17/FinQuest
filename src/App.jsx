import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import CurrencyBg from "./components/shared/CurrencyBg";

function App() {
  return (
    <div className="min-h-screen bg-vault-bg">
      <CurrencyBg />
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
