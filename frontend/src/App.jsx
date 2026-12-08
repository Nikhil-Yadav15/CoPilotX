import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import AgentOutput from './components/AgentOutput';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import NewIdeaModal from './components/NewIdeaModal';
import SettingsModal from './components/SettingsModal';
import ToastContainer from './components/Toast';
import useDarkMode from './hooks/useDarkMode';
import { generateAgentBrief } from './utils/agentSimulator';

const HISTORY_KEY = 'copilotx_idea_history';

function App() {
  const [darkMode, setDarkMode] = useDarkMode();
  const [responses, setResponses] = useState({});
  const [responseSources, setResponseSources] = useState({});
  const [loadingStates, setLoadingStates] = useState({});
  const [currentStartupIdea, setCurrentStartupIdea] = useState('');
  const [activeTab, setActiveTab] = useState('ALL');
  const [isNewIdeaModalOpen, setIsNewIdeaModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'info') => {
      const notificationsEnabled = localStorage.getItem('copilotx_notifications') !== 'false';
      if (!notificationsEnabled && type === 'info') return;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => dismissToast(id), 3500);
    },
    [dismissToast]
  );

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const isAnalyzing = Object.values(loadingStates).some(Boolean);

  const handleSubmitIdea = async (idea) => {
    setCurrentStartupIdea(idea);
    setActiveTab('ALL');
    const agents = ['CEO', 'CTO', 'CMO', 'CFO'];

    const newLoadingStates = agents.reduce((acc, agent) => {
      acc[agent] = true;
      return acc;
    }, {});
    setLoadingStates(newLoadingStates);
    setResponses({});
    setResponseSources({});

    const collected = {};
    const collectedSources = {};
    const responsePromises = agents.map(async (agent) => {
      try {
        const { content, source } = await generateAgentBrief(agent, idea);
        collected[agent] = content;
        collectedSources[agent] = source;
        setResponses((prev) => ({ ...prev, [agent]: content }));
        setResponseSources((prev) => ({ ...prev, [agent]: source }));
      } catch {
        const fallbackMsg = `Unable to generate the ${agent} brief. Please retry.`;
        collected[agent] = fallbackMsg;
        collectedSources[agent] = 'simulated';
        setResponses((prev) => ({ ...prev, [agent]: fallbackMsg }));
        setResponseSources((prev) => ({ ...prev, [agent]: 'simulated' }));
      } finally {
        setLoadingStates((prev) => ({ ...prev, [agent]: false }));
      }
    });

    await Promise.all(responsePromises);

    const autoSave = localStorage.getItem('copilotx_autoSave') !== 'false';
    if (autoSave) {
      setHistory((prev) => [
        {
          id: `${Date.now()}`,
          idea,
          responses: collected,
          sources: collectedSources,
          createdAt: new Date().toISOString(),
        },
        ...prev.slice(0, 7),
      ]);
    }
    notify('All four executive briefs are ready.', 'success');
  };

  const handleRegenerateAgent = async (agent) => {
    setLoadingStates((prev) => ({ ...prev, [agent]: true }));

    try {
      const { content, source } = await generateAgentBrief(
        agent,
        currentStartupIdea || 'regenerated analysis'
      );
      setResponses((prev) => ({ ...prev, [agent]: content }));
      setResponseSources((prev) => ({ ...prev, [agent]: source }));
      notify(`${agent} brief updated.`, 'success');
    } catch {
      setResponses((prev) => ({
        ...prev,
        [agent]: `Unable to regenerate the ${agent} brief. Please try again.`,
      }));
      notify(`Failed to regenerate ${agent} brief.`, 'error');
    } finally {
      setLoadingStates((prev) => ({ ...prev, [agent]: false }));
    }
  };

  const handleSelectHistory = (item) => {
    setCurrentStartupIdea(item.idea);
    setResponses(item.responses || {});
    setResponseSources(item.sources || {});
    setActiveTab('ALL');
    notify('Loaded pitch from history.', 'info');
  };

  const handleSelectAgentFromSidebar = (agent) => {
    setActiveTab(agent);
    const el = document.getElementById(`agent-card-${agent}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="app-shell bg-canvas text-ink">
      <Header
        responses={responses}
        startupIdea={currentStartupIdea}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        isAnalyzing={isAnalyzing}
        onNewIdea={() => setIsNewIdeaModalOpen(true)}
        onSettings={() => setIsSettingsModalOpen(true)}
        onNotify={notify}
      />

      <main className="flex-1 w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Workspace Header */}
        <div className="mb-6 sm:mb-8 pb-6 border-b border-line">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink [text-wrap:balance]">
            Startup Strategy Workspace
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary mt-1.5 max-w-[65ch]">
            Evaluate a product concept across strategy, engineering, marketing, and unit economics in one structured view.
          </p>
        </div>

        {/* Two-Zone Responsive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-6 lg:gap-8 items-start">
          <div className="min-w-0 space-y-6">
            <InputArea onSubmit={handleSubmitIdea} />

            {currentStartupIdea && (
              <div className="rounded-app border border-line bg-surface px-4 py-3 text-sm flex items-baseline gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.05em] text-ink-muted shrink-0">
                  Active pitch
                </span>
                <span className="text-ink truncate">{currentStartupIdea}</span>
              </div>
            )}

            <AgentOutput
              responses={responses}
              responseSources={responseSources}
              loadingStates={loadingStates}
              startupIdea={currentStartupIdea}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              onRegenerate={handleRegenerateAgent}
              onNotify={notify}
            />
          </div>

          <div className="min-w-0">
            <Sidebar
              responses={responses}
              loadingStates={loadingStates}
              history={history}
              activeTab={activeTab}
              onSelectHistory={handleSelectHistory}
              onSelectAgent={handleSelectAgentFromSidebar}
            />
          </div>
        </div>
      </main>

      <Footer darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <NewIdeaModal
        isOpen={isNewIdeaModalOpen}
        onClose={() => setIsNewIdeaModalOpen(false)}
        onSubmit={handleSubmitIdea}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        onNotify={notify}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;
