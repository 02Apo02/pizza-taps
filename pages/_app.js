import "@/styles/globals.css";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//libtl.com/sdk.js";
    script.setAttribute("data-zone", "9778322");
    script.setAttribute("data-sdk", "show_9778322");
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return <Component {...pageProps} />;
}
