import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import AdminGate from '../components/AdminGate';
import DirectorDashboard from '../components/DirectorDashboard';
import { useGame } from '../context/GameContext';

const Admin = () => {
    const [unlocked, setUnlocked] = useState(false);
    const { gameState } = useGame();

    if (!gameState.currentUser || gameState.currentUser.email !== 'perdiguizzi.angel@escuelamartinguemes.com') {
        return <Navigate to="/hall" />;
    }

    if (!unlocked) {
        return <AdminGate onUnlock={() => setUnlocked(true)} />;
    }

    return <DirectorDashboard />;
};

export default Admin;
