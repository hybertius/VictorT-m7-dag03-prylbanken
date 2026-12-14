// Steg 2 · useState: komponentens minne. Ändras state ritar React om komponenten.
// UPPGIFT: Gör en räknare.
//   - const [antal, setAntal] = useState(0);
//   - <p> med texten "Antal dagar: " och antal
//   - tre knappar: Plus (antal + 1), Minus (antal - 1, avstängd när antal är 0) och Nollställ (tillbaka till 0)
//   - Tips: onClick={() => setAntal(antal + 1)}
import { useState } from "react";
import Button from "./Button.tsx";

export default function Raknare() {
  const [antal, setAntal] = useState(0);
  return (
    <div>
      <p>Antal dagar: {antal}</p>
      <Button onClick={() => setAntal(antal + 1)}>Plus</Button>
      <Button disabled={antal === 0} onClick={() => setAntal(antal - 1)}>
        Minus
      </Button>
      <Button onClick={() => setAntal(0)}>Nollställ</Button>
    </div>
  );
}
