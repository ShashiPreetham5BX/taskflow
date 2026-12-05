import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
    title: "TaskFlow",
    description: "Full-stack task management dashboard"
};

export default function RootLayout({
    children
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="bg-gray-50 text-gray-900">

                <nav className="bg-slate-900 text-white p-4">
                    <div className="max-w-3xl mx-auto flex justify-between items-center">

                        <Link
                            href="/"
                            className="text-xl font-bold"
                        >
                            TaskFlow
                        </Link>

                        <div className="flex gap-4">
                            <Link href="/">Dashboard</Link>
                            <Link href="/about">About</Link>
                        </div>

                    </div>
                </nav>

                {children}

                <footer className="text-center text-gray-500 p-6">
                    MyTaskFlow
                </footer>

            </body>
        </html>
    );
}