import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import createEmotionServer from "@emotion/server/create-instance";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import App from "./App";

export function render() {
  const cache = createCache({ key: "css" });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache);
  const html = renderToString(
    <CacheProvider value={cache}>
      <App />
    </CacheProvider>
  );

  return {
    html,
    styles: constructStyleTagsFromChunks(extractCriticalToChunks(html)),
    initTheme: renderToStaticMarkup(<InitColorSchemeScript attribute="class" />),
  };
}
