"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();
  return (
    <nav>
      <Link href="/">Home</Link>
      {" | "}
      <Link href="/notes">Notes</Link>
      {" | "}
      <Link href="/users">Users</Link>
      {" | "}
      {session ? (
        <>
          <Link href="/notes/new">Create Note</Link>
          {" | "}
          <em>{session.user?.name} Logged In</em>{" "}
          <button onClick={() => signOut()}>Logout</button>
        </>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </nav>
  );
}
