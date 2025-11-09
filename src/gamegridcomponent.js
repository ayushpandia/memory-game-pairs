import { useState, useEffect } from "react";
import {
  DIMENSION as N,
  GRID_VALUES,
  COLORED_CELL,
  UNCOLORED_CELL,
  DELETED_CELL,
} from "./constants";

export default function GameGridComponent() {
  const [grid, setGrid] = useState(() =>
    Array.from({ length: N }, () => Array(N).fill(COLORED_CELL))
  );
  const [disableGridClick, setDisableGridClick] = useState(false);
  const getIsColored = (idx) => {
    let row = Math.floor(idx / N);
    let col = idx % N;
    return grid[row][col];
  };
  const getCellValue = (idx) => {
    let row = Math.floor(idx / N);
    let col = idx % N;
    return GRID_VALUES[row][col];
  };
  const handleCellClick = (idx) => {
    let row = Math.floor(idx / N);
    let col = idx % N;
    setGrid(() => {
      let updatedGrid = [...grid];
      updatedGrid[row][col] = UNCOLORED_CELL;
      return updatedGrid;
    });
  };

  useEffect(() => {
    let openedCells = 0;
    let setOfVals = new Set();
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++)
        if (grid[i][j] === UNCOLORED_CELL) {
          openedCells += 1;
          setOfVals.add(GRID_VALUES[i][j]);
        }
    }
    if (openedCells === 2) {
      handleReset(setOfVals.size === 1);
    }
  }, [grid]);

  const handleReset = async (isCancelCase) => {
    setDisableGridClick(true);
    setTimeout(() => {
      if (isCancelCase) {
        handleCancelCase();
      } else handleLostCase();
      setDisableGridClick(false);
    }, 1000);
    // await sleep();
  };

  const handleCancelCase = async () => {
    setGrid(() => {
      let newGrid = [...grid];
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++)
          if (grid[i][j] === UNCOLORED_CELL) {
            newGrid[i][j] = DELETED_CELL;
            GRID_VALUES[i][j] = null;
          }
      }
      return newGrid;
    });
  };

  const handleLostCase = async () => {
    setGrid(() => {
      let newGrid = [...grid];
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++)
          if (grid[i][j] === UNCOLORED_CELL) {
            newGrid[i][j] = COLORED_CELL;
          }
      }
      return newGrid;
    });
  };

  // CHECK(uncommented call above), EITHER THIS WAY OR USING setTimeout DIRECT BOTH WORKS (VVI)
  const sleep = () => {
    return new Promise((resolve, reject) => {
      setTimeout(resolve, 1000);
    });
  };

  return (
    <>
      <div className="game-board">
        {Array.from({ length: N * N }).map((_, idx) => {
          let buttonState = getIsColored(idx);
          let classname =
            buttonState === COLORED_CELL
              ? `btn btn-${idx}`
              : `btn-open btn-${idx}`;
          return (
            <button
              disabled={disableGridClick}
              className={classname}
              onClick={() => handleCellClick(idx)}
            >
              {!(buttonState === COLORED_CELL)
                ? buttonState === DELETED_CELL
                  ? ""
                  : getCellValue(idx)
                : ""}
            </button>
          );
        })}
      </div>
    </>
  );
}
