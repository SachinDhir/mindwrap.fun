
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import HomePage from './pages/HomePage.jsx';
import DailyChallengeListPage from './pages/DailyChallengeListPage.jsx';
import LifeSimulatorPage from './pages/LifeSimulatorPage.jsx';
import SkillCategoriesPage from './pages/SkillCategoriesPage.jsx';
import ResourcesPage from './pages/ResourcesPage.jsx';
import { Toaster } from 'sonner';

function App() {
    return (
        <ErrorBoundary>
            <Router>
                <ScrollToTop />
                <Toaster position="top-center" />
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/daily-challenge" element={<DailyChallengeListPage />} />
                    <Route path="/life-simulator" element={<LifeSimulatorPage />} />
                    <Route path="/skill-categories" element={<SkillCategoriesPage />} />
                    <Route path="/resources" element={<ResourcesPage />} />
                    <Route path="*" element={
                      <div className="min-h-screen flex items-center justify-center bg-background p-4 text-center">
                        <div className="game-card max-w-md w-full p-8">
                          <h1 className="text-4xl font-black text-foreground mb-4">404</h1>
                          <p className="text-xl font-bold text-muted-foreground mb-8">Page Not Found</p>
                          <a href="/" className="game-button w-full">Return Home</a>
                        </div>
                      </div>
                    } />
                </Routes>
            </Router>
        </ErrorBoundary>
    );
}

export default App;
