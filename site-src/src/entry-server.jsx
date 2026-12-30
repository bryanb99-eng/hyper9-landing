import { renderToString } from "react-dom/server";
import { PAGES, Site } from "@/pages";

export const pages = Object.entries(PAGES).map(([id, p]) => ({ id, head: p.head, path: p.path, files: p.files }));
export const render = (id) => renderToString(<Site page={id} />);
