import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { DiscordBot } from '../App';

interface AddBotModalProps {
  onClose: () => void;
  onAddManual: (bot: DiscordBot) => void;
  existingIds: string[];
}

export function AddBotModal({ onClose, onAddManual, existingIds }: AddBotModalProps) {
  const { t } = useLanguage();
  const [botId, setBotId] = useState('');
  const [botName, setBotName] = useState('');
  const [botDescription, setBotDescription] = useState('');
  const [botAvatarUrl, setBotAvatarUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const cleanId = botId.trim();
    const cleanName = botName.trim();
    
    if (!cleanId) {
      setError(t.modal.errorEmpty);
      return;
    }
    
    if (!/^\d{17,20}$/.test(cleanId)) {
      setError(t.modal.errorInvalid);
      return;
    }
    
    if (existingIds.includes(cleanId)) {
      setError(t.modal.errorExists);
      return;
    }

    if (!cleanName) {
      setError(t.modal.errorNameEmpty);
      return;
    }

    const manualBot: DiscordBot = {
      id: cleanId,
      username: cleanName,
      global_name: cleanName,
      avatar: null,
      discriminator: '0',
      public_flags: 0,
      bot: true,
      banner: null,
      accent_color: null,
      banner_color: null,
      description: botDescription.trim() || undefined,
      avatarUrl: botAvatarUrl.trim() || undefined,
      isManual: true,
    };

    onAddManual(manualBot);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-[#2f3136] rounded-2xl w-full max-w-md p-6 shadow-2xl border border-purple-500/20 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">{t.modal.title}</h2>
          <p className="text-gray-400 mt-2">{t.modal.subtitle}</p>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Client ID */}
            <div>
              <label htmlFor="botId" className="block text-sm font-medium text-gray-300 mb-2">
                {t.modal.label} <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="botId"
                value={botId}
                onChange={(e) => {
                  setBotId(e.target.value);
                  setError('');
                }}
                placeholder={t.modal.placeholder}
                className="w-full px-4 py-3 bg-[#36393f] text-white placeholder-gray-500 rounded-xl border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
              />
            </div>

            {/* Bot Name */}
            <div>
              <label htmlFor="botName" className="block text-sm font-medium text-gray-300 mb-2">
                {t.modal.labelName} <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                id="botName"
                value={botName}
                onChange={(e) => {
                  setBotName(e.target.value);
                  setError('');
                }}
                placeholder={t.modal.placeholderName}
                className="w-full px-4 py-3 bg-[#36393f] text-white placeholder-gray-500 rounded-xl border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
              />
            </div>

            {/* Avatar URL */}
            <div>
              <label htmlFor="botAvatar" className="block text-sm font-medium text-gray-300 mb-2">
                {t.modal.labelAvatar} <span className="text-gray-500">({t.modal.optional})</span>
              </label>
              <input
                type="url"
                id="botAvatar"
                value={botAvatarUrl}
                onChange={(e) => setBotAvatarUrl(e.target.value)}
                placeholder={t.modal.placeholderAvatar}
                className="w-full px-4 py-3 bg-[#36393f] text-white placeholder-gray-500 rounded-xl border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">{t.modal.avatarTip}</p>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="botDescription" className="block text-sm font-medium text-gray-300 mb-2">
                {t.modal.labelDescription} <span className="text-gray-500">({t.modal.optional})</span>
              </label>
              <textarea
                id="botDescription"
                value={botDescription}
                onChange={(e) => setBotDescription(e.target.value)}
                placeholder={t.modal.placeholderDescription}
                rows={3}
                className="w-full px-4 py-3 bg-[#36393f] text-white placeholder-gray-500 rounded-xl border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all resize-none"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
          
          {/* Help Text */}
          <div className="mt-4 mb-6 p-3 bg-[#36393f] rounded-lg">
            <p className="text-xs text-gray-400">
              💡 <strong className="text-gray-300">{t.modal.tip}</strong>{' '}
              <a 
                href="https://discord.com/developers/applications" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-purple-400 hover:underline"
              >
                {t.modal.tipLink}
              </a>
              {' '}→ Application ID
            </p>
          </div>
          
          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-[#36393f] hover:bg-[#40444b] text-gray-300 font-medium rounded-xl transition-colors"
            >
              {t.modal.cancel}
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-colors"
            >
              {t.modal.add}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
