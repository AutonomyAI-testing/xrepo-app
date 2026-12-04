import { Header } from "./components/Header";
import { CartPage } from "./pages/CartPage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  return (
    <>
      <Header />
      <CartPage />
      <SettingsPage />
    </>
  );
}
