import { hydrateRoot, createRoot } from "react-dom/client";
import { Site } from "@/pages";
import "@/index.css";

const el = document.getElementById("root");
const page = document.body.dataset.page || "home";
if (el.firstElementChild) hydrateRoot(el, <Site page={page} />);
else createRoot(el).render(<Site page={page} />);
