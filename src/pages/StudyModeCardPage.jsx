import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useParams } from "react-router";
import { useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DoneIcon from "@mui/icons-material/Done";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import ReactCardFlip from "react-card-flip";

function StudyModeCardPage() {
  const { deckId } = useParams();

  const decksInStorage = localStorage.getItem("decks");
  const [decks] = useState(decksInStorage ? JSON.parse(decksInStorage) : []);
  const currentDeck = decks.find((deck) => deck.id === deckId);

  const [flippedCards, setFlippedCards] = useState({});

  const savedStatus = localStorage.getItem(`cardStatus-${deckId}`);
  const [cardStatus, setCardStatus] = useState(
    savedStatus ? JSON.parse(savedStatus) : {}
  );

  const savedFilter = localStorage.getItem(`cardStatusFilter-${deckId}`);
  const [statusFilter, setStatusFilter] = useState(
    savedFilter ? savedFilter : "new"
  );

  const handleSetStatus = (id, status) => {
    const updatedStatus = {
      ...cardStatus,
      [id]: status,
    };
    setCardStatus(updatedStatus);
    localStorage.setItem(`cardStatus-${deckId}`, JSON.stringify(updatedStatus));
  };

  const handleSetFilter = (filter) => {
    setStatusFilter(filter);
    localStorage.setItem(`cardStatusFilter-${deckId}`, filter);
  };

  const handleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredCards = currentDeck?.flashcards.filter((card) => {
    const status = cardStatus[card.id];
    if (statusFilter === "new") return !status;
    return status === statusFilter;
  });

  if (!currentDeck) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="h5">Deck not found.</Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          sx={{ mt: 2 }}
        >
          Back to Decks
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h4">{currentDeck.name}</Typography>
        <Button
          component={RouterLink}
          to={`/deck/${deckId}/study`}
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
        >
          Back
        </Button>
      </Box>

      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <Button
          variant={statusFilter === "new" ? "contained" : "outlined"}
          onClick={() => handleSetFilter("new")}
        >
          New
        </Button>
        <Button
          variant={statusFilter === "learning" ? "contained" : "outlined"}
          color="warning"
          onClick={() => handleSetFilter("learning")}
        >
          Learning
        </Button>
        <Button
          variant={statusFilter === "mastered" ? "contained" : "outlined"}
          color="success"
          onClick={() => handleSetFilter("mastered")}
        >
          Mastered
        </Button>
      </Box>

      {filteredCards.length === 0 ? (
        <Typography>No cards found for this filter.</Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredCards.map((card) => {
            const status = cardStatus[card.id];
            const isFlipped = flippedCards[card.id];

            const StatusChip = status ? (
              <Chip
                icon={
                  status === "mastered" ? (
                    <DoneAllIcon color="success" />
                  ) : (
                    <DoneIcon />
                  )
                }
                label=""
                size="small"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  backgroundColor: "transparent",
                }}
              />
            ) : null;

            const StatusButtons = (
              <Box
                sx={{
                  position: "absolute",
                  bottom: 8,
                  left: 8,
                  display: "flex",
                  gap: 1,
                  flexWrap: "wrap",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {!status && (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="warning"
                      onClick={() => handleSetStatus(card.id, "learning")}
                    >
                      Learning
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => handleSetStatus(card.id, "mastered")}
                    >
                      Mastered
                    </Button>
                  </>
                )}
                {status === "learning" && (
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    onClick={() => handleSetStatus(card.id, "mastered")}
                  >
                    Mastered
                  </Button>
                )}
              </Box>
            );

            return (
              <Grid item xs={12} sm={6} md={3} key={card.id}>
                <ReactCardFlip isFlipped={isFlipped} flipDirection="horizontal">
                  {["front", "back"].map((side) => (
                    <Card
                      key={side}
                      onClick={() => handleFlip(card.id)}
                      sx={{
                        height: 180,
                        width: 180,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        p: 2,
                        position: "relative",
                        backgroundColor:
                          side === "back" ? "#E3F2F3" : "#ffffff",
                        color: side === "back" ? "#1F2937" : "#1F2937",
                      }}
                    >
                      <CardContent sx={{ textAlign: "center" }}>
                        <Typography
                          variant="subtitle1"
                          sx={{ userSelect: "none" }}
                        >
                          {side === "front" ? card.front : card.back}
                        </Typography>
                        {StatusButtons}
                      </CardContent>
                      {StatusChip}
                    </Card>
                  ))}
                </ReactCardFlip>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Container>
  );
}

export default StudyModeCardPage;
