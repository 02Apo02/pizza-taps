import { useState } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    if (id && password) {
      localStorage.setItem("playerId", id);
      router.push("/dashboard");
    }
  };

  return (
    <div>
      <h2>Giriş Yap</h2>
      <input placeholder="ID" onChange={(e) => setId(e.target.value)} />
      <input type="password" placeholder="Şifre" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Giriş</button>
    </div>
  );
}
