import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";

export default function LoginScreen({ onLogin }) {
  console.log(onLogin);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Valor: ", e);
    console.log("Email enviado:", e.target.velue);
    if (email && password) {
      return <Navigate to="/Dashboard" />;
    }
  };

  return (
    <div className="mobile-container flex items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">
              AP
            </span>
          </div>
          <CardTitle className="text-2xl font-bold text-primary">
            AssetPro
          </CardTitle>
          <p className="text-muted-foreground">Gestão de Ativos Industriais</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <Input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Entrar
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Esqueceu a senha?
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
