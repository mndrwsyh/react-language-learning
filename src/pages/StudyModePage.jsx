import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router";

function StudyModePage() {
  const decksInStorage = localStorage.getItem("decks");
  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );

  return (
    <Container maxWidth="md" sx={{ py: "60px" }}>
      <Typography variant="h3" gutterBottom>
        Study Time
      </Typography>

      {decks.length === 0 ? (
        <Typography>No decks yet. Start by creating one!</Typography>
      ) : (
        <Grid container spacing={3}>
          {decks.map((deck) => (
            <Grid item xs={12} sm={6} key={deck.id}>
              <Card>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h6" gutterBottom>
                      {deck.name}
                    </Typography>
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, deck.id)}
                    ></IconButton>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {deck.flashcards.length} card(s)
                  </Typography>
                  <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button
                      component={RouterLink}
                      to={`/deck/${deck.id}/studycard`}
                      variant="outlined"
                      sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
                    >
                      View Deck
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default StudyModePage;
