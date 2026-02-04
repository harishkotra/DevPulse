import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ApiProvider } from './contexts/ApiContext';
import { UserProvider } from './contexts/UserContext';
import { AppShell } from './components/AppShell';
import Home from './pages/Home';
import Preferences from './pages/Preferences';
import Reader from './pages/Reader';
import { Profile, Saved } from './pages/ProfileSaved';

function App() {
  return (
    <ApiProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AppShell />}>
              <Route index element={<Home />} />
              <Route path="saved" element={<Saved />} />
              <Route path="preferences" element={<Preferences />} />
              <Route path="profile" element={<Profile />} />
              <Route path="article/:id" element={<Reader />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </ApiProvider>
  );
}

export default App;
