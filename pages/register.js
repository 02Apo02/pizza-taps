import { useState } from "react";
import { useRouter } from "next/router";

export default function Register() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = () => {
    if (id && password) {
      localStorage.setItem("playerId", id);
      alert("Kayıt başarılı!");
      router.push("/dashboard");
    }
  };

  return (
    <div>
      <h2>Kayıt Ol</h2>
      <input placeholder="ID" onChange={(e) => setId(e.target.value)} />
      <input type="password" placeholder="Şifre" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleRegister}>Kayıt</button>
    </div>
  );
}
