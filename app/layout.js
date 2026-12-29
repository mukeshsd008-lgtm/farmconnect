import "./globals.css";
import { FarmProvider } from "../components/FarmProvider";
import { Shell } from "../components/Shell";

export const metadata = {
  title: "Farm Connect 2.0",
  description: "Tamil Nadu marketplace connecting farmers, buyers, transport, cold storage, equipment and labour.",
};

const themeScript = `(function(){try{if(localStorage.getItem('fc-theme')==='dark')document.documentElement.setAttribute('data-theme','dark')}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@400;500;650&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <FarmProvider>
          <Shell>{children}</Shell>
        </FarmProvider>
      </body>
    </html>
  );
}
