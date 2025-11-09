import { useState } from "react";
import GameGridComponent from "./gamegridcomponent";
export default function GameComponent() {
  const [isGameLive, setIsGameLive] = useState(false);
  return (
    <>
      <h1>Memory Game</h1>
      {!isGameLive ? (
        <button onClick={() => setIsGameLive(true)}>Play Game</button>
      ) : (
        <GameGridComponent />
      )}
    </>
  );
}
