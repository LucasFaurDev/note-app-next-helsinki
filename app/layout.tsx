import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <nav>
          <Link href="/">Home</Link>
          {" | "}
          <Link href="/notes">Notes</Link>
          {" | "}
          <Link href="/notes/new">Create New</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
