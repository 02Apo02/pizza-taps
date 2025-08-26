import Link from "next/link";

export default function Home() {
  return (
    <div className="home">
      <h1>🍕 Pizza Game</h1>
      <Link href="/login">Giriş Yap</Link>
      <br/>
      <Link href="/register">Kayıt Ol</Link>
    </div>
  );
}
