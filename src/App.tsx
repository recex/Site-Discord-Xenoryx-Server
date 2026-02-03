import { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Header } from './components/Header';
import { AboutSection } from './components/AboutSection';
import { BotCard } from './components/BotCard';
import { AddBotModal } from './components/AddBotModal';
import { Footer } from './components/Footer';

export interface DiscordBot {
  id: string;
  username: string;
  avatar: string | null;
  discriminator: string;
  public_flags: number;
  bot: boolean;
  banner: string | null;
  accent_color: number | null;
  global_name: string | null;
  banner_color: string | null;
  description?: string;
  avatarUrl?: string;
  isManual?: boolean;
}

function AppContent() {
  const { t } = useLanguage();
  const [bots, setBots] = useState<DiscordBot[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [customBotIds, setCustomBotIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('xenoryx_bot_ids');
    return saved ? JSON.parse(saved) : [];
  });
  const [manualBots, setManualBots] = useState<DiscordBot[]>(() => {
    const saved = localStorage.getItem('xenoryx_manual_bots');
    return saved ? JSON.parse(saved) : [];
  });

  const fetchBotInfo = async (botId: string): Promise<DiscordBot | null> => {
    // Tentar múltiplos proxies CORS
    const corsProxies = [
      `https://corsproxy.io/?${encodeURIComponent(`https://discord.com/api/v10/users/${botId}`)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://discord.com/api/v10/users/${botId}`)}`,
    ];

    for (const proxyUrl of corsProxies) {
      try {
        const response = await fetch(proxyUrl, {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data && data.id) {
            return data;
          }
        }
      } catch (err) {
        console.log(`Proxy failed, trying next...`);
      }
    }
    
    return null;
  };

  const fetchAllBots = async () => {
    setLoading(true);
    
    if (customBotIds.length === 0) {
      setBots([...manualBots]);
      setLoading(false);
      return;
    }

    try {
      const botPromises = customBotIds.map(id => fetchBotInfo(id));
      const results = await Promise.all(botPromises);
      const validBots = results.filter((bot): bot is DiscordBot => bot !== null);
      
      // Combinar bots da API com bots manuais
      setBots([...validBots, ...manualBots]);
    } catch (err) {
      console.error('Error fetching bots:', err);
      setBots([...manualBots]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBots();
  }, [customBotIds, manualBots]);

  const addManualBot = (bot: DiscordBot) => {
    const newManualBots = [...manualBots, bot];
    setManualBots(newManualBots);
    localStorage.setItem('xenoryx_manual_bots', JSON.stringify(newManualBots));
  };

  const removeBot = (botId: string) => {
    // Remover dos IDs automáticos
    const newIds = customBotIds.filter(id => id !== botId);
    setCustomBotIds(newIds);
    localStorage.setItem('xenoryx_bot_ids', JSON.stringify(newIds));
    
    // Remover dos bots manuais
    const newManualBots = manualBots.filter(bot => bot.id !== botId);
    setManualBots(newManualBots);
    localStorage.setItem('xenoryx_manual_bots', JSON.stringify(newManualBots));
  };

  const totalBots = bots.length;

  return (
    <div className="min-h-screen bg-[#1a1b1e]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header botCount={totalBots} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* About Section */}
        <AboutSection />

        {/* Bots Section */}
        <section className="mt-16" id="bots">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Discord <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Bots</span>
            </h2>
          </div>

          {/* Add Bot Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all hover:scale-105 shadow-lg shadow-purple-500/25"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {t.bots.addBot}
            </button>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-gray-400">{t.bots.loading}</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && bots.length === 0 && (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2f3136] rounded-full mb-6">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t.bots.noBots}</h3>
              <p className="text-gray-400 max-w-md mx-auto mb-6">
                {t.bots.noBotsDescription}
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {t.bots.addFirstBot}
              </button>
            </div>
          )}

          {/* Bots Grid */}
          {!loading && bots.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bots.map((bot) => (
                <BotCard key={bot.id} bot={bot} onRemove={() => removeBot(bot.id)} />
              ))}
            </div>
          )}

          {/* Info Section */}
          <section className="mt-16 bg-[#2f3136] rounded-2xl p-6 sm:p-8 border border-purple-500/10">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {t.howToUse.title}
            </h2>
            <div className="space-y-4 text-gray-300">
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <p>{t.howToUse.step1}</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <p>{t.howToUse.step2}</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                <p>{t.howToUse.step3}</p>
              </div>
              <div className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center text-sm font-bold">4</span>
                <p>{t.howToUse.step4}</p>
              </div>
            </div>
          </section>
        </section>
      </main>

      <Footer />

      {/* Add Bot Modal */}
      {showAddModal && (
        <AddBotModal 
          onClose={() => setShowAddModal(false)} 
          onAddManual={addManualBot}
          existingIds={[...customBotIds, ...manualBots.map(b => b.id)]}
        />
      )}
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
