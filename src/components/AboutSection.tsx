import { useLanguage } from '../context/LanguageContext';

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16" id="about">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-[#2f3136] to-[#36393f] rounded-3xl p-8 sm:p-12 border border-purple-500/20 shadow-2xl shadow-purple-500/10">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-2xl font-black text-white">X</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.about.title}</h2>
          </div>

          {/* Content */}
          <div className="space-y-6 text-gray-300 leading-relaxed">
            {t.about.content.map((paragraph, index) => (
              <p key={index} className="text-base sm:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Slogan */}
          <div className="mt-10 pt-8 border-t border-gray-700">
            <p className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-center italic">
              "{t.about.slogan}"
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="mt-8 flex justify-center gap-4">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse delay-100" />
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-200" />
          </div>
        </div>
      </div>
    </section>
  );
}
