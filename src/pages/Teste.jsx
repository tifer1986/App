import React, { useRef, useState } from "react";
import { Input } from "@/components/ui/input.jsx";

function Formulario() {
  const inputRef = useRef(null);
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const valorDigitado = inputRef.current.value;
    setEmail(valorDigitado);

    console.log("Email enviado:", valorDigitado);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-2 border border-blue-500 rounded p-2">
        <Input
          type="email"
          ref={inputRef}
          placeholder="Digite seu e-mail"
          className="h-10 border border-gray-300 rounded px-3 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="h-10 flex items-center bg-blue-600 text-white font-semibold px-4 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 hover:bg-blue-700 transition"
        >
          Enviar
        </button>
      </div>
    </form>
  );
}
export default Formulario;
