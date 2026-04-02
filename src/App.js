import { useState } from "react";
import "./styles.css";

// ===== FORMATOS =====
const formatosFolha = {
  "48x33": { largura: 480, altura: 330 },
  F9: { largura: 220, altura: 320 },
  F8: { largura: 240, altura: 330 },
  "56x32": { largura: 560, altura: 320 },
  "66x33": { largura: 660, altura: 330 },
  "70x33": { largura: 700, altura: 330 },
};

const formatosFinais = {
  A4: { largura: 210, altura: 297 },
  CARTA: { largura: 216, altura: 279 },
  A3: { largura: 297, altura: 420 },
};

// ===== CORES =====
const coresMap = {
  "4x0": 1,
  "4x4": 2,
  "1x0": 1,
  "1x1": 2,
};

// ===== FUNÇÃO =====
function calcularAproveitamento(folha, final) {
  const f = formatosFolha[folha];
  const p = formatosFinais[final];

  if (!f || !p) return 0;

  const normal =
    Math.floor(f.largura / p.largura) * Math.floor(f.altura / p.altura);

  const girado =
    Math.floor(f.largura / p.altura) * Math.floor(f.altura / p.largura);

  return Math.max(normal, girado);
}

// ===== APP =====
export default function App() {
  const [folhas, setFolhas] = useState(0);
  const [formatoFolha, setFormatoFolha] = useState("48x33");
  const [formatoFinal, setFormatoFinal] = useState("A4");
  const [cores, setCores] = useState("4x0");

  const aproveitamento = calcularAproveitamento(formatoFolha, formatoFinal);

  const lados = coresMap[cores] || 1;
  const clicks = (folhas || 0) * aproveitamento * lados;

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">DPrint</h1>
        <p className="subtitle">Calculadora de Impressão</p>

        <input
          type="number"
          placeholder="Quantidade de folhas"
          className="input"
          value={folhas}
          onChange={(e) => setFolhas(Number(e.target.value))}
        />

        <select
          className="input"
          value={formatoFolha}
          onChange={(e) => setFormatoFolha(e.target.value)}
        >
          {Object.keys(formatosFolha).map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
        <select
          className="input"
          value={formatoFinal}
          onChange={(e) => setFormatoFinal(e.target.value)}
        >
          {Object.keys(formatosFinais).map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={cores}
          onChange={(e) => setCores(e.target.value)}
        >
          <option value="4x0">4x0</option>
          <option value="4x4">4x4</option>
          <option value="1x0">1x0</option>
          <option value="1x1">1x1</option>
        </select>

        <div className="result">
          <p>
            Aproveitamento: <strong>{aproveitamento}</strong>
          </p>
          <p className="clicks">{clicks} clicks</p>
        </div>

        <button
          className="button"
          onClick={() => alert(`Total de clicks: ${clicks}`)}
        >
          Calcular
        </button>
      </div>
    </div>
  );
}
