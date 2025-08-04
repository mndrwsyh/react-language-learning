import { BrowserRouter as Router, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import AddNewCardPage from "./pages/AddNewCardPage";
import DeckListPage from "./pages/DeckListPage";

import StudyModePage from "./pages/StudyModePage";
import DeckViewPage from "./pages/DeckViewPage";
import { Toaster } from "react-hot-toast";
import StudyModeCardPage from "./pages/StudyModeCardPage";

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<DeckListPage />} />
          <Route path="/deck/:deckId/add" element={<AddNewCardPage />} />
          <Route path="/deck/:deckId/study" element={<StudyModePage />} />
          <Route path="/deck/:deckId" element={<DeckViewPage />} />
          <Route
            path="/deck/:deckId/studycard"
            element={<StudyModeCardPage />}
          />
        </Routes>
        <Toaster position="top-center" reverseOrder={false} />
      </Router>
    </>
  );
}

export default App;
