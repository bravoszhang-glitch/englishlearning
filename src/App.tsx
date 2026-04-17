import { useState } from 'react';
import Home from './pages/Home';
import Association from './pages/Association';
import Chunking from './pages/Chunking';
import Palace from './pages/Palace';
import Spaced from './pages/Spaced';
import Stats from './pages/Stats';
import KnowledgeBank from './pages/KnowledgeBank';
import './App.css';

type Page =
  | 'home'
  | 'bank'
  | 'association'
  | 'chunking'
  | 'palace'
  | 'spaced'
  | 'stats';

function App() {
  const [page, setPage] = useState<Page>('home');

  const goHome = () => setPage('home');

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <Home onNavigate={(p) => setPage(p as Page)} />;
      case 'bank':
        return <KnowledgeBank onBack={goHome} />;
      case 'association':
        return <Association onBack={goHome} />;
      case 'chunking':
        return <Chunking onBack={goHome} />;
      case 'palace':
        return <Palace onBack={goHome} />;
      case 'spaced':
        return <Spaced onBack={goHome} />;
      case 'stats':
        return <Stats onBack={goHome} />;
    }
  };

  const tabs: { id: Page; icon: string; label: string }[] = [
    { id: 'home', icon: '🏠', label: '首页' },
    { id: 'bank', icon: '📚', label: '单词本' },
    { id: 'association', icon: '🔗', label: '联想' },
    { id: 'chunking', icon: '🧩', label: '分类' },
    { id: 'palace', icon: '🏰', label: '宫殿' },
    { id: 'spaced', icon: '📅', label: '复习' },
    { id: 'stats', icon: '📊', label: '统计' },
  ];

  return (
    <>
      {renderPage()}

      <div className="tab-bar">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`tab-item ${page === t.id ? 'active' : ''}`}
            onClick={() => setPage(t.id)}
          >
            <span className="tab-icon">{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

export default App;
