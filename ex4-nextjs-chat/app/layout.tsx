import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Next.js + Jabrod RAG Chat',
    description: 'Production-ready RAG application with Next.js and Jabrod SDK',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
