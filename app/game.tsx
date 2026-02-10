import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Board = (string | null)[];

export default function TicTacToeScreen() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);

  const calculateWinner = (squares: Board): string | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  };

  const getAIMove = (squares: Board): number => {
    // Check if AI can win
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        const testBoard = [...squares];
        testBoard[i] = "O";
        if (calculateWinner(testBoard) === "O") return i;
      }
    }

    // Block player from winning
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        const testBoard = [...squares];
        testBoard[i] = "X";
        if (calculateWinner(testBoard) === "X") return i;
      }
    }

    // Take center
    if (squares[4] === null) return 4;

    // Take corners
    const corners = [0, 2, 6, 8];
    const emptyCorners = corners.filter((i) => squares[i] === null);
    if (emptyCorners.length > 0) {
      return emptyCorners[Math.floor(Math.random() * emptyCorners.length)];
    }

    // Take any available spot
    const emptySpots = squares
      .map((val: string | null, idx: number) => (val === null ? idx : null))
      .filter((val) => val !== null);
    return emptySpots[Math.floor(Math.random() * emptySpots.length)] as number;
  };

  const handlePress = (index: number) => {
    if (board[index] !== null || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = "X";

    const winnerAfterPlayer = calculateWinner(newBoard);
    if (winnerAfterPlayer) {
      setBoard(newBoard);
      setWinner(winnerAfterPlayer);
      setGameOver(true);
      return;
    }

    const emptySpots = newBoard.filter((val) => val === null).length;
    if (emptySpots === 0) {
      setBoard(newBoard);
      setGameOver(true);
      return;
    }

    // AI move
    const aiMove = getAIMove(newBoard);
    newBoard[aiMove] = "O";

    const winnerAfterAI = calculateWinner(newBoard);
    if (winnerAfterAI) {
      setBoard(newBoard);
      setWinner(winnerAfterAI);
      setGameOver(true);
      return;
    }

    const emptySpotsAfterAI = newBoard.filter((val) => val === null).length;
    if (emptySpotsAfterAI === 0) {
      setBoard(newBoard);
      setGameOver(true);
      return;
    }

    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setGameOver(false);
    setWinner(null);
  };

  const isBoardFull = board.every((cell) => cell !== null);
  const status = winner
    ? `${winner === "X" ? "You Win!" : "AI Wins!"}`
    : isBoardFull
      ? "It's a Draw!"
      : "Your turn (X)";

  return (
    <View style={styles.container}>
      <SafeAreaView edges={["top"]} style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={28} color="#007AFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Tic Tac Toe</Text>
          <View style={{ width: 28 }} />
        </View>

        <View style={styles.content}>
          <Text style={styles.status}>{status}</Text>

          <View style={styles.board}>
            {board.map((cell: string | null, index: number) => (
              <TouchableOpacity
                key={index}
                style={styles.cell}
                onPress={() => handlePress(index)}
                disabled={gameOver || cell !== null}
              >
                <Text style={styles.cellText}>{cell}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.button} onPress={resetGame}>
            <Text style={styles.buttonText}>New Game</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  status: {
    fontSize: 18,
    marginBottom: 24,
    color: "#666",
    fontWeight: "500",
  },
  board: {
    width: 280,
    height: 280,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  cell: {
    width: "31%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    backgroundColor: "#fafafa",
  },
  cellText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#1a1a1a",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
