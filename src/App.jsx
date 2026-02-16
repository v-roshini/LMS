import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import WelcomeScreen from "./components/WelcomeScreen/WelcomeScreen";
import SignupPage from "./components/SignupPage/SignupPage"; // Imported your file
import CustomizeHero from "./components/CustomizeHero/CustomizeHero";
import SubjectDetailPage from "./components/subjectPage/SubjectDetailPage";
import SubjectListPage from "./components/subjectPage/SubjectListPage";
import TicTacToe from "./components/GamePage/TicTacToe";
import MemoryCards from "./components/GamePage/MemoryCards";
import WordSearch from "./components/GamePage/WordSearch";

function App() {
  return (
    <Router>
      <Routes>
        {/* The Welcome Screen acts as the Login/Home */}
        <Route path="/" element={<WelcomeScreen />} />

        {/* The new Signup Page Route */}
        <Route path="/signup" element={<SignupPage />} />

        {/* Other Routes */}
        <Route path="/customize-hero" element={<CustomizeHero />} />
        <Route path="/subjects" element={<SubjectListPage />} />
        <Route path="/subject/:subjectId/:topicId" element={<SubjectDetailPage />} />
        
        {/* Game Routes */}
        <Route path="/brain-games/tictactoe" element={<TicTacToe />} />
        <Route path="/brain-games/memory" element={<MemoryCards />} />
        <Route path="/brain-games/wordsearch" element={<WordSearch />} />

        {/* Fallback: redirect unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
