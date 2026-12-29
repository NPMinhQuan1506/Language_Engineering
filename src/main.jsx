import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const folderUrl = 'https://drive.google.com/drive/folders/1y2kPK8tLM_FyxdWue5gJjddTCfOOZCpr';
const folderView = 'https://drive.google.com/embeddedfolderview?id=1y2kPK8tLM_FyxdWue5gJjddTCfOOZCpr#list';

function App() {
  const [page, setPage] = useState('tracker');
  return <div className="app">
    <header className="navigation"><strong>Language Engineering</strong>
      <nav aria-label="Main navigation">
        <button aria-current={page === 'tracker' ? 'page' : undefined} onClick={() => setPage('tracker')}>Mục lục / Tracker</button>
        <button aria-current={page === 'drive' ? 'page' : undefined} onClick={() => setPage('drive')}>Google Drive</button>
      </nav>
    </header>
    {page === 'tracker' ? <iframe title="P0 Foundation bilingual table of contents" src={`${import.meta.env.BASE_URL}P0_Foundation_W01_TOC.html`} /> :
      <main className="drive-page">
        <div className="drive-heading"><div><h1>Thư mục học tập / Learning folder</h1><p>Browse the latest contents in Google Drive. Sign in with an account that can access this folder.</p></div>
          <a href={folderUrl} target="_blank" rel="noreferrer">Mở trong Google Drive ↗</a></div>
        <iframe title="Google Drive learning folder" src={folderView} />
        <p className="hint">If the folder does not appear, open it in Google Drive using the link above. Google controls sign-in and access.</p>
      </main>}
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);
