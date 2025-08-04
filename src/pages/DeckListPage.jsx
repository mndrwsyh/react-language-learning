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
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { nanoid } from "nanoid";
import toast from "react-hot-toast";
import SettingsIcon from "@mui/icons-material/Settings";
import Swal from "sweetalert2";

function DeckListPage() {
  const decksInStorage = localStorage.getItem("decks");
  const [decks, setDecks] = useState(
    decksInStorage ? JSON.parse(decksInStorage) : []
  );
  const [deckName, setDeckName] = useState("");

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedDeckId, setSelectedDeckId] = useState(null);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editedDeckName, setEditedDeckName] = useState("");

  const handleMenuOpen = (event, deckId) => {
    setAnchorEl(event.currentTarget);
    setSelectedDeckId(deckId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEditDialogOpen = () => {
    const deck = decks.find((d) => d.id === selectedDeckId);
    if (deck) {
      setEditedDeckName(deck.name);
      setEditDialogOpen(true);
    }
  };

  const handleEditSave = () => {
    if (editedDeckName.trim() === "") {
      toast.error("Deck name cannot be empty.");
      return;
    }

    const updatedDecks = decks.map((deck) =>
      deck.id === selectedDeckId ? { ...deck, name: editedDeckName } : deck
    );
    setDecks(updatedDecks);
    localStorage.setItem("decks", JSON.stringify(updatedDecks));
    toast.success("Deck name updated!");
    setEditDialogOpen(false);
    setSelectedDeckId(null);
  };

  const handleAddDeck = () => {
    if (deckName.trim() === "") {
      toast.error("Please enter a deck name.");
      return;
    }

    const newDeck = {
      id: nanoid(),
      name: deckName,
      flashcards: [],
    };

    const updatedDecks = [...decks, newDeck];
    setDecks(updatedDecks);
    localStorage.setItem("decks", JSON.stringify(updatedDecks));
    toast.success("Deck created!");
    setDeckName("");
  };

  const handleDelete = (id) => {
    if (!id) return;

    Swal.fire({
      title: "Are you sure?",
      text: "This deck will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedDecks = decks.filter((deck) => deck.id !== id);
        setDecks(updatedDecks);
        localStorage.setItem("decks", JSON.stringify(updatedDecks));
        toast.success("Deck deleted!");
        setSelectedDeckId(null); // clear selection
      }
    });
  };

  return (
    <Container maxWidth="md" sx={{ py: "60px" }}>
      <Typography variant="h3" gutterBottom>
        My Flashcard Decks
      </Typography>

      <Box
        component="form"
        sx={{ display: "flex", gap: 2, mb: 4 }}
        onSubmit={(e) => {
          e.preventDefault();
          handleAddDeck();
        }}
      >
        <TextField
          fullWidth
          label="New Deck Name"
          value={deckName}
          onChange={(e) => setDeckName(e.target.value)}
        />
        <Button
          variant="contained"
          onClick={handleAddDeck}
          sx={{ backgroundColor: " #4F9DA6" }}
        >
          Add
        </Button>
      </Box>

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
                      sx={{ color: "#1F2937" }}
                    >
                      <SettingsIcon />
                    </IconButton>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {deck.flashcards.length} card(s)
                  </Typography>
                  <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button
                      component={RouterLink}
                      to={`/deck/${deck.id}`}
                      variant="outlined"
                      sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
                    >
                      View Deck
                    </Button>

                    <Button
                      component={RouterLink}
                      to={`/deck/${deck.id}/add`}
                      variant="contained"
                      sx={{ backgroundColor: " #4F9DA6" }}
                    >
                      Add Card
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Settings Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem
          onClick={() => {
            handleEditDialogOpen(); // open first
            handleMenuClose(); // then close
          }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleDelete(selectedDeckId);
            handleMenuClose();
          }}
        >
          Delete
        </MenuItem>
      </Menu>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
        <DialogTitle>Edit Deck Name</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Deck Name"
            value={editedDeckName}
            onChange={(e) => setEditedDeckName(e.target.value)}
            autoFocus
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setEditDialogOpen(false)}
            sx={{ borderColor: " #4F9DA6", color: " #4F9DA6" }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleEditSave}
            variant="contained"
            sx={{ backgroundColor: " #4F9DA6" }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default DeckListPage;
