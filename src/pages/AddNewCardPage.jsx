import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import { Link as RouterLink, useNavigate, useParams } from "react-router";
import { useState } from "react";
import { nanoid } from "nanoid";
import toast from "react-hot-toast";

function AddNewCardPage() {
  const { deckId } = useParams();
  const navigate = useNavigate();

  const decksInStorage = localStorage.getItem("decks");
  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );

  const currentDeck = decks.find((deck) => deck.id === deckId);

  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [status, setStatus] = useState("new");

  const handleAddCard = () => {
    if (front.trim() === "" || back.trim() === "") {
      alert("Please fill in both sides.");
      return;
    }

    const newCard = {
      id: nanoid(),
      front,
      back,
      status,
    };

    const updatedDecks = decks.map((deck) =>
      deck.id === deckId
        ? { ...deck, flashcards: [...deck.flashcards, newCard] }
        : deck
    );

    setDecks(updatedDecks);
    localStorage.setItem("decks", JSON.stringify(updatedDecks));

    toast.success("Card added successfully!");
    setFront("");
    setBack("");
    setStatus("new");
    navigate(`/deck/${deckId}`);
  };

  if (!currentDeck) {
    return (
      <Container maxWidth="md" sx={{ py: "60px" }}>
        <Typography variant="h5">Deck not found.</Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: "60px" }}>
      <Typography variant="h4" gutterBottom>
        Add New Card to <b>{currentDeck.name}</b>
      </Typography>

      <Paper elevation={3} sx={{ p: "20px" }}>
        <TextField
          fullWidth
          label="Front (Word)"
          value={front}
          onChange={(e) => setFront(e.target.value)}
        />
        <TextField
          fullWidth
          label="Back (Translation)"
          value={back}
          sx={{ mt: 2 }}
          onChange={(e) => setBack(e.target.value)}
        />

        <Box
          sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}
        >
          <Button
            color="primary"
            variant="contained"
            onClick={handleAddCard}
            sx={{ backgroundColor: "#4F9DA6" }}
          >
            Save Card
          </Button>
          <Button
            component={RouterLink}
            to="/"
            variant="outlined"
            sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
          >
            Cancel
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default AddNewCardPage;
