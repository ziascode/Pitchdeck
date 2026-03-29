import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Archivo, Gabarito } from "next/font/google";

const gabarito = Gabarito({
  subsets: ["latin"],
  variable: "--font-gabarito",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div
      className={`${gabarito.variable} ${archivo.variable} min-h-screen font-sans antialiased`}
    >
      <Component {...pageProps} />
    </div>
  );
}
