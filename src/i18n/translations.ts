export type Language = 'pt' | 'en' | 'ru' | 'ja';

export interface Translations {
  nav: {
    home: string;
    about: string;
    bots: string;
  };
  header: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    botsAvailable: string;
    possibilities: string;
    online: string;
  };
  about: {
    title: string;
    content: string[];
    slogan: string;
  };
  bots: {
    addBot: string;
    addFirstBot: string;
    loading: string;
    noBots: string;
    noBotsDescription: string;
    pendingBots: string;
    pendingBotsDescription: string;
    idsAdded: string;
    addToServer: string;
    removeBot: string;
    clientId: string;
    verified: string;
    tryAgain: string;
    errorLoading: string;
  };
  modal: {
    title: string;
    subtitle: string;
    label: string;
    placeholder: string;
    tip: string;
    tipLink: string;
    cancel: string;
    add: string;
    errorEmpty: string;
    errorInvalid: string;
    errorExists: string;
    errorApi: string;
    errorNameEmpty: string;
    modeAuto: string;
    modeManual: string;
    loading: string;
    labelName: string;
    placeholderName: string;
    labelDescription: string;
    placeholderDescription: string;
    manualInfo: string;
    labelAvatar: string;
    placeholderAvatar: string;
    avatarTip: string;
    optional: string;
  };
  howToUse: {
    title: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
  };
  footer: {
    rights: string;
    madeWith: string;
  };
}

export const translations: Record<Language, Translations> = {
  pt: {
    nav: {
      home: 'Início',
      about: 'Sobre',
      bots: 'Bots',
    },
    header: {
      title: 'Xenoryx',
      titleHighlight: 'Team',
      subtitle: 'Transformando ideias em experiências digitais únicas. Conheça nossos bots do Discord e leve inovação para seu servidor!',
      botsAvailable: 'Bots Disponíveis',
      possibilities: 'Possibilidades',
      online: 'Online',
    },
    about: {
      title: 'Sobre a Xenoryx Team',
      content: [
        'A Xenoryx Team é um grupo criativo de desenvolvimento movido por inovação, design e experiências digitais marcantes. Nosso foco é construir sistemas interativos, visuais imersivos e projetos únicos que unem tecnologia e imaginação.',
        'Nossa missão é transformar ideias em criações funcionais e visualmente impactantes — de plataformas web a sistemas de jogos e interfaces experimentais.',
        'Cada projeto criado pela Xenoryx carrega nossa assinatura: atenção aos detalhes, criatividade e a vontade constante de ultrapassar limites.',
      ],
      slogan: 'Nós não apenas construímos. Nós criamos experiências.',
    },
    bots: {
      addBot: 'Adicionar Bot',
      addFirstBot: 'Adicionar Primeiro Bot',
      loading: 'Carregando bots...',
      noBots: 'Nenhum bot adicionado',
      noBotsDescription: 'Adicione seus bots do Discord usando o Client ID para mostrar eles aqui!',
      pendingBots: 'Bots pendentes',
      pendingBotsDescription: 'Você tem bot(s) adicionado(s), mas a API do Discord requer autenticação para buscar informações públicas.',
      idsAdded: 'IDs adicionados:',
      addToServer: 'Adicionar ao Servidor',
      removeBot: 'Remover bot',
      clientId: 'Client ID',
      verified: 'Verificado',
      tryAgain: 'Tentar novamente',
      errorLoading: 'Não foi possível carregar os bots. A API pública do Discord tem limitações. Verifique se os IDs estão corretos.',
    },
    modal: {
      title: 'Adicionar Bot',
      subtitle: 'Insira o Client ID do seu bot do Discord',
      label: 'Client ID (Application ID)',
      placeholder: 'Ex: 123456789012345678',
      tip: 'Você encontra o Client ID no',
      tipLink: 'Discord Developer Portal',
      cancel: 'Cancelar',
      add: 'Adicionar',
      errorEmpty: 'Por favor, insira um Client ID',
      errorInvalid: 'Client ID inválido. Deve conter apenas números (17-20 dígitos)',
      errorExists: 'Este bot já foi adicionado',
      errorApi: 'Não foi possível buscar o bot automaticamente. Use o modo manual.',
      errorNameEmpty: 'Por favor, insira o nome do bot',
      modeAuto: '🔄 Automático',
      modeManual: '✏️ Manual',
      loading: 'Buscando...',
      labelName: 'Nome do Bot',
      placeholderName: 'Ex: Meu Bot Incrível',
      labelDescription: 'Descrição (opcional)',
      placeholderDescription: 'Descreva o que seu bot faz...',
      manualInfo: 'No modo manual, você adiciona as informações do bot diretamente. O link de convite será gerado automaticamente!',
      labelAvatar: 'URL do Avatar',
      placeholderAvatar: 'https://exemplo.com/avatar.png',
      avatarTip: 'Cole a URL de uma imagem para o avatar do bot',
      optional: 'opcional',
    },
    howToUse: {
      title: 'Como usar',
      step1: 'Acesse o Discord Developer Portal',
      step2: 'Selecione seu bot e copie o Application ID (Client ID)',
      step3: 'Clique em "Adicionar Bot" e cole o ID',
      step4: 'Se a API não funcionar, use o modo manual para adicionar seu bot!',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      madeWith: 'Feito com 💜 pela Xenoryx Team',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      bots: 'Bots',
    },
    header: {
      title: 'Xenoryx',
      titleHighlight: 'Team',
      subtitle: 'Transforming ideas into unique digital experiences. Discover our Discord bots and bring innovation to your server!',
      botsAvailable: 'Available Bots',
      possibilities: 'Possibilities',
      online: 'Online',
    },
    about: {
      title: 'About Xenoryx Team',
      content: [
        'Xenoryx Team is a creative development group driven by innovation, design, and powerful digital experiences. Our focus is to build interactive systems, immersive visuals, and unique projects that blend technology with imagination.',
        'Our mission is to transform ideas into functional and visually striking creations — from web platforms to game systems and experimental interfaces.',
        'Every project crafted by Xenoryx carries our signature: attention to detail, creativity, and the constant desire to push boundaries.',
      ],
      slogan: "We don't just build. We create experiences.",
    },
    bots: {
      addBot: 'Add Bot',
      addFirstBot: 'Add First Bot',
      loading: 'Loading bots...',
      noBots: 'No bots added',
      noBotsDescription: 'Add your Discord bots using the Client ID to show them here!',
      pendingBots: 'Pending bots',
      pendingBotsDescription: 'You have bot(s) added, but the Discord API requires authentication to fetch public information.',
      idsAdded: 'Added IDs:',
      addToServer: 'Add to Server',
      removeBot: 'Remove bot',
      clientId: 'Client ID',
      verified: 'Verified',
      tryAgain: 'Try again',
      errorLoading: 'Failed to load bots. The public Discord API has limitations. Check if the IDs are correct.',
    },
    modal: {
      title: 'Add Bot',
      subtitle: 'Enter your Discord bot Client ID',
      label: 'Client ID (Application ID)',
      placeholder: 'Ex: 123456789012345678',
      tip: 'You can find the Client ID at',
      tipLink: 'Discord Developer Portal',
      cancel: 'Cancel',
      add: 'Add',
      errorEmpty: 'Please enter a Client ID',
      errorInvalid: 'Invalid Client ID. Must contain only numbers (17-20 digits)',
      errorExists: 'This bot has already been added',
      errorApi: 'Could not fetch bot automatically. Use manual mode.',
      errorNameEmpty: 'Please enter the bot name',
      modeAuto: '🔄 Automatic',
      modeManual: '✏️ Manual',
      loading: 'Searching...',
      labelName: 'Bot Name',
      placeholderName: 'Ex: My Awesome Bot',
      labelDescription: 'Description (optional)',
      placeholderDescription: 'Describe what your bot does...',
      manualInfo: 'In manual mode, you add the bot information directly. The invite link will be generated automatically!',
      labelAvatar: 'Avatar URL',
      placeholderAvatar: 'https://example.com/avatar.png',
      avatarTip: 'Paste an image URL for the bot avatar',
      optional: 'optional',
    },
    howToUse: {
      title: 'How to use',
      step1: 'Go to the Discord Developer Portal',
      step2: 'Select your bot and copy the Application ID (Client ID)',
      step3: 'Click "Add Bot" and paste the ID',
      step4: 'If the API doesn\'t work, use manual mode to add your bot!',
    },
    footer: {
      rights: 'All rights reserved.',
      madeWith: 'Made with 💜 by Xenoryx Team',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'О нас',
      bots: 'Боты',
    },
    header: {
      title: 'Xenoryx',
      titleHighlight: 'Team',
      subtitle: 'Превращаем идеи в уникальные цифровые впечатления. Откройте для себя наших Discord-ботов и привнесите инновации на свой сервер!',
      botsAvailable: 'Доступные боты',
      possibilities: 'Возможности',
      online: 'Онлайн',
    },
    about: {
      title: 'О команде Xenoryx',
      content: [
        'Xenoryx Team — это креативная команда разработчиков, движимая инновациями, дизайном и мощными цифровыми решениями. Мы создаём интерактивные системы, иммерсивную визуализацию и уникальные проекты, объединяющие технологии и воображение.',
        'Наша миссия — превращать идеи в функциональные и визуально впечатляющие продукты: от веб-платформ до игровых систем и экспериментальных интерфейсов.',
        'Каждый проект, созданный Xenoryx, несёт нашу подпись: внимание к деталям, креативность и стремление выходить за границы возможного.',
      ],
      slogan: 'Мы не просто создаём. Мы создаём впечатления.',
    },
    bots: {
      addBot: 'Добавить бота',
      addFirstBot: 'Добавить первого бота',
      loading: 'Загрузка ботов...',
      noBots: 'Боты не добавлены',
      noBotsDescription: 'Добавьте своих Discord-ботов, используя Client ID, чтобы показать их здесь!',
      pendingBots: 'Ожидающие боты',
      pendingBotsDescription: 'У вас добавлены бот(ы), но API Discord требует аутентификации для получения публичной информации.',
      idsAdded: 'Добавленные ID:',
      addToServer: 'Добавить на сервер',
      removeBot: 'Удалить бота',
      clientId: 'Client ID',
      verified: 'Проверенный',
      tryAgain: 'Попробовать снова',
      errorLoading: 'Не удалось загрузить ботов. Публичный API Discord имеет ограничения. Проверьте правильность ID.',
    },
    modal: {
      title: 'Добавить бота',
      subtitle: 'Введите Client ID вашего Discord-бота',
      label: 'Client ID (Application ID)',
      placeholder: 'Пример: 123456789012345678',
      tip: 'Вы можете найти Client ID на',
      tipLink: 'Discord Developer Portal',
      cancel: 'Отмена',
      add: 'Добавить',
      errorEmpty: 'Пожалуйста, введите Client ID',
      errorInvalid: 'Неверный Client ID. Должен содержать только цифры (17-20 цифр)',
      errorExists: 'Этот бот уже добавлен',
      errorApi: 'Не удалось получить бота автоматически. Используйте ручной режим.',
      errorNameEmpty: 'Пожалуйста, введите имя бота',
      modeAuto: '🔄 Автоматически',
      modeManual: '✏️ Вручную',
      loading: 'Поиск...',
      labelName: 'Имя бота',
      placeholderName: 'Пример: Мой Крутой Бот',
      labelDescription: 'Описание (необязательно)',
      placeholderDescription: 'Опишите, что делает ваш бот...',
      manualInfo: 'В ручном режиме вы добавляете информацию о боте напрямую. Ссылка для приглашения будет сгенерирована автоматически!',
      labelAvatar: 'URL аватара',
      placeholderAvatar: 'https://пример.com/avatar.png',
      avatarTip: 'Вставьте URL изображения для аватара бота',
      optional: 'необязательно',
    },
    howToUse: {
      title: 'Как использовать',
      step1: 'Перейдите на Discord Developer Portal',
      step2: 'Выберите своего бота и скопируйте Application ID (Client ID)',
      step3: 'Нажмите "Добавить бота" и вставьте ID',
      step4: 'Если API не работает, используйте ручной режим для добавления бота!',
    },
    footer: {
      rights: 'Все права защищены.',
      madeWith: 'Сделано с 💜 командой Xenoryx',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      about: '概要',
      bots: 'ボット',
    },
    header: {
      title: 'Xenoryx',
      titleHighlight: 'Team',
      subtitle: 'アイデアをユニークなデジタル体験に変えます。私たちのDiscordボットを発見し、あなたのサーバーにイノベーションをもたらしましょう！',
      botsAvailable: '利用可能なボット',
      possibilities: '可能性',
      online: 'オンライン',
    },
    about: {
      title: 'Xenoryxチームについて',
      content: [
        'Xenoryxチームは、革新、デザイン、そして力強いデジタル体験を原動力とするクリエイティブな開発チームです。私たちは、テクノロジーと想像力を融合させたインタラクティブなシステム、没入感のあるビジュアル、そして独自のプロジェクトを生み出しています。',
        '私たちの使命は、アイデアを機能的で視覚的に印象的な作品へと変えることです。ウェブプラットフォームからゲームシステム、実験的なインターフェースまで幅広く取り組んでいます。',
        'Xenoryxが手がけるすべてのプロジェクトには、細部へのこだわり、創造性、そして限界を超えようとする姿勢が込められています。',
      ],
      slogan: '私たちは、ただ作るのではありません。体験を創り出します。',
    },
    bots: {
      addBot: 'ボットを追加',
      addFirstBot: '最初のボットを追加',
      loading: 'ボットを読み込み中...',
      noBots: 'ボットが追加されていません',
      noBotsDescription: 'Client IDを使用してDiscordボットを追加し、ここに表示させましょう！',
      pendingBots: '保留中のボット',
      pendingBotsDescription: 'ボットが追加されていますが、Discord APIは公開情報を取得するために認証が必要です。',
      idsAdded: '追加されたID:',
      addToServer: 'サーバーに追加',
      removeBot: 'ボットを削除',
      clientId: 'Client ID',
      verified: '認証済み',
      tryAgain: '再試行',
      errorLoading: 'ボットの読み込みに失敗しました。Discord公開APIには制限があります。IDが正しいか確認してください。',
    },
    modal: {
      title: 'ボットを追加',
      subtitle: 'DiscordボットのClient IDを入力してください',
      label: 'Client ID (Application ID)',
      placeholder: '例: 123456789012345678',
      tip: 'Client IDは次の場所で見つけることができます:',
      tipLink: 'Discord Developer Portal',
      cancel: 'キャンセル',
      add: '追加',
      errorEmpty: 'Client IDを入力してください',
      errorInvalid: '無効なClient ID。数字のみ（17-20桁）である必要があります',
      errorExists: 'このボットはすでに追加されています',
      errorApi: 'ボットを自動的に取得できませんでした。手動モードを使用してください。',
      errorNameEmpty: 'ボット名を入力してください',
      modeAuto: '🔄 自動',
      modeManual: '✏️ 手動',
      loading: '検索中...',
      labelName: 'ボット名',
      placeholderName: '例: 私の素晴らしいボット',
      labelDescription: '説明（オプション）',
      placeholderDescription: 'ボットの機能を説明してください...',
      manualInfo: '手動モードでは、ボット情報を直接追加します。招待リンクは自動的に生成されます！',
      labelAvatar: 'アバターURL',
      placeholderAvatar: 'https://example.com/avatar.png',
      avatarTip: 'ボットのアバター用の画像URLを貼り付けてください',
      optional: 'オプション',
    },
    howToUse: {
      title: '使い方',
      step1: 'Discord Developer Portalにアクセス',
      step2: 'ボットを選択し、Application ID（Client ID）をコピー',
      step3: '「ボットを追加」をクリックしてIDを貼り付け',
      step4: 'APIが機能しない場合は、手動モードを使用してボットを追加してください！',
    },
    footer: {
      rights: 'All rights reserved.',
      madeWith: 'Made with 💜 by Xenoryx Team',
    },
  },
};

export const languageNames: Record<Language, string> = {
  pt: '🇧🇷 Português',
  en: '🇺🇸 English',
  ru: '🇷🇺 Русский',
  ja: '🇯🇵 日本語',
};
