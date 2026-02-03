import { DiscordBot } from '../App';
import { useLanguage } from '../context/LanguageContext';

interface BotCardProps {
  bot: DiscordBot;
  onRemove: () => void;
}

export function BotCard({ bot, onRemove }: BotCardProps) {
  const { t } = useLanguage();

  // Gerar URL do avatar
  const getAvatarUrl = () => {
    // Se tiver avatarUrl personalizado (modo manual), usar ele
    if (bot.avatarUrl) {
      return bot.avatarUrl;
    }
    // Se tiver avatar do Discord
    if (bot.avatar) {
      return `https://cdn.discordapp.com/avatars/${bot.id}/${bot.avatar}.png?size=256`;
    }
    // Avatar padrão do Discord baseado no ID
    const defaultIndex = Number(BigInt(bot.id) % BigInt(5));
    return `https://cdn.discordapp.com/embed/avatars/${defaultIndex}.png`;
  };

  const avatarUrl = getAvatarUrl();
  const inviteUrl = `https://discord.com/oauth2/authorize?client_id=${bot.id}&permissions=8&scope=bot%20applications.commands`;
  const displayName = bot.global_name || bot.username;

  return (
    <div className="group relative bg-[#2f3136] rounded-xl overflow-hidden transition-all duration-300 hover:transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="absolute top-3 right-3 z-10 p-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
        title={t.bots.removeBot}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
      
      {/* Banner / Color Header */}
      <div 
        className="h-20 bg-gradient-to-r from-purple-600 to-indigo-600"
        style={bot.banner_color ? { background: bot.banner_color } : undefined}
      />
      
      {/* Avatar */}
      <div className="relative px-6 -mt-12">
        <div className="relative inline-block">
          <img
            src={avatarUrl}
            alt={displayName}
            className="w-24 h-24 rounded-full bg-[#36393f] ring-4 ring-[#2f3136] object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = `https://cdn.discordapp.com/embed/avatars/0.png`;
            }}
          />
          {/* Online Status */}
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-[#2f3136]" title="Online" />
        </div>
      </div>
      
      {/* Bot Info */}
      <div className="px-6 pt-4 pb-6">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <h3 className="text-xl font-bold text-white">{displayName}</h3>
          {/* Verified Bot Badge */}
          {bot.public_flags && (bot.public_flags & 65536) !== 0 && (
            <div className="bg-purple-600 rounded-full p-1" title={t.bots.verified}>
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
          )}
          {/* Bot Badge */}
          <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-semibold rounded">BOT</span>
          {/* Manual Badge */}
          {bot.isManual && (
            <span className="px-2 py-0.5 bg-indigo-600/50 text-indigo-300 text-xs font-semibold rounded">MANUAL</span>
          )}
        </div>
        
        <p className="text-gray-400 text-sm mb-1">@{bot.username}</p>
        
        {/* Description */}
        {bot.description && (
          <p className="text-gray-300 text-sm mt-3 line-clamp-3">{bot.description}</p>
        )}
        
        {/* Bot ID */}
        <div className="mt-4 p-3 bg-[#36393f] rounded-lg">
          <p className="text-xs text-gray-400 mb-1">{t.bots.clientId}</p>
          <code className="text-purple-400 text-sm break-all">{bot.id}</code>
        </div>
        
        {/* Flags Info */}
        {bot.public_flags !== undefined && bot.public_flags > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {(bot.public_flags & 65536) !== 0 && (
              <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">
                ✓ {t.bots.verified}
              </span>
            )}
            {(bot.public_flags & 524288) !== 0 && (
              <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded-full">
                HTTP Interactions
              </span>
            )}
          </div>
        )}
        
        {/* Invite Button */}
        <a
          href={inviteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-center rounded-lg transition-all duration-200 shadow-lg shadow-purple-500/25"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            {t.bots.addToServer}
          </span>
        </a>
      </div>
    </div>
  );
}
