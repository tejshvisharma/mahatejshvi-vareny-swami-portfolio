import "./globals.css";

export const metadata = {
  title: "Mahatejshvi Swami — Full-Stack Developer",
  description: "MERN stack developer building secure, scalable applications. React, Node.js, GSAP animations.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
