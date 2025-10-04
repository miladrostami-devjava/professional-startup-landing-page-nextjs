import "./globals.css";
import {ThemeProvider} from "next-themes";


export const metadata = {
    title: "Milad Rostami | Modern Next.js Landing Page",
    description: "A clean and responsive Next.js landing page template styled with Tailwind CSS. Perfect for startups, portfolios, and business websites.",
    keywords: [
        "Next.js landing page",
        "Tailwind CSS",
        "Portfolio website",
        "Business landing page",
        "Milad Rostami developer",
    ],
    authors: [{ name: "Milad Rostami", url: "https://github.com/miladrostami-devjava" }],
    themeColor: "#ffffff",
    openGraph: {
        title: "Milad Rostami | Modern Next.js Landing Page",
        description: "Clean, responsive, and modern landing page template built with Next.js and Tailwind CSS.",
        url: "https://your-domain.com", // جایگزین با دامنه واقعی
        siteName: "Milad Rostami Landing Page",
        images: [
            {
                url: "/img/og-image.png",
                width: 1200,
                height: 630,
                alt: "Landing Page Preview",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Milad Rostami | Modern Next.js Landing Page",
        description: "Responsive landing page template with Next.js and Tailwind CSS.",
        creator: "@your_twitter_handle", // جایگزین با نام کاربری واقعی
        images: ["/img/og-image.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            maxVideoPreview: -1,
            maxImagePreview: "large",
            maxSnippet: -1,
        },
    },
};



export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
        <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}
