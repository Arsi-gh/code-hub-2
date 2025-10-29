import Sidebar from "@/components/sidebar";
import "./globals.css";
import "highlight.js/styles/atom-one-dark.css";

export const metadata = {
  title: "Code library",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="max-w-screen h-screen flex">
        <Sidebar/>
        {children}
      </body>
    </html>
  );
}
