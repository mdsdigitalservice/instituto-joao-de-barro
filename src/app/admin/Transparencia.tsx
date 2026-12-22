"use client";

import { useState } from "react";
import { Documentos } from "./Documentos";
import { Parcerias } from "./Parcerias";

export function Transparencia({ avisar }: { avisar: (m: string) => void }) {
  const [parte, setParte] = useState<"documentos" | "parcerias">("documentos");
  return (
    <>
      <div className="admin-abas-mini" role="group" aria-label="Transparência" style={{ marginBottom: 16 }}>
        <button aria-pressed={parte === "documentos"} onClick={() => setParte("documentos")}>Documentos oficiais</button>
        <button aria-pressed={parte === "parcerias"} onClick={() => setParte("parcerias")}>Parcerias</button>
      </div>
      {parte === "documentos" ? <Documentos avisar={avisar} /> : <Parcerias avisar={avisar} />}
    </>
  );
}
