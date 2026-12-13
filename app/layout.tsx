import type { Metadata } from "next";
import "./globals.css";
import "../components/site.css";

export const metadata: Metadata = {
  title: "Светлана Ощепкова — HTML-верстальщик, frontend-разработчик",
  description:
    "Портфолио Светланы Ощепковой: адаптивная верстка лендингов и сайтов по макетам Figma, опыт на WordPress, Битрикс, Tilda и GetCourse.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru">
      <head>
        {/* Шрифт Onest с кириллицей подключаем обычной ссылкой */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Onest:wght@400;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}