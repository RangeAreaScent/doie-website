// All Wren Words marketing-page prose, keyed by language. Rendered by
// components/wren/WrenPage.tsx. Facts follow the released 1.0 app, checked by
// the Wren session on 2026-12-30. Screen names (Today, Notes, Recap ...) use the
// app's own localized names; Daily Talk, Roleplay, Read & Talk, Job Interview
// and Inbox stay in English in every language, as in the app.
// Do not claim: search across notes, automatic saving, on-device AI, a Claude
// subscription sign-in, or moving devices with a backup file.

export type Lang = "en" | "ko" | "es" | "pt" | "ja" | "fr" | "it";

export const LANGS: Lang[] = ["en", "ko", "es", "pt", "ja", "fr", "it"];

// Wren lives on its own subdomain, wren.doie.cc. Public paths are
// subdomain-ROOT (en = "/", the rest = "/<lang>"); a host rewrite in
// middleware.ts maps them onto the /wren route tree internally. So in-page
// nav (<Link>, the switcher) uses these root-relative paths, while metadata
// canonical/alternate URLs must be ABSOLUTE — metadataBase is https://doie.cc,
// so a relative path would wrongly resolve back to the apex.
export const SITE = "https://wren.doie.cc";

// Native label for the switcher + the public (subdomain-root) path each locale
// lives at. Used for in-page <Link> navigation.
export const LOCALES: { code: Lang; short: string; label: string; href: string }[] = [
  { code: "en", short: "EN", label: "English", href: "/" },
  { code: "ko", short: "KO", label: "한국어", href: "/ko" },
  { code: "es", short: "ES", label: "Español", href: "/es" },
  { code: "pt", short: "PT", label: "Português", href: "/pt" },
  { code: "ja", short: "JA", label: "日本語", href: "/ja" },
  { code: "fr", short: "FR", label: "Français", href: "/fr" },
  { code: "it", short: "IT", label: "Italiano", href: "/it" },
];

// Public (subdomain-root) path for in-page navigation.
export function hrefFor(lang: Lang): string {
  return lang === "en" ? "/" : `/${lang}`;
}

// Absolute canonical URL per locale — for metadata only (see SITE note above).
export function canonicalFor(lang: Lang): string {
  return lang === "en" ? `${SITE}/` : `${SITE}/${lang}`;
}

// For metadata.alternates.languages — every locale's absolute canonical URL.
export const ALTERNATES: Record<string, string> = Object.fromEntries(
  LOCALES.map((l) => [l.code, canonicalFor(l.code)]),
);

export type Card = { t: string; b: string };

export type WrenCopy = {
  metaTitle: string;
  metaDescription: string;
  navDownload: string;
  heroKicker: string;
  heroTitleA: string;
  heroTitleB: string;
  heroSub: string;
  spec: string[];
  featKicker: string;
  featTitle: string;
  // Order matches FEATURE_SHOTS in WrenPage.tsx.
  features: Card[];
  macKicker: string;
  macTitle: string;
  macBody: string;
  langKicker: string;
  langTitle: string;
  langBody: string;
  beta: string;
  aiKicker: string;
  aiTitle: string;
  aiCards: Card[];
  aiNote: string;
  privKicker: string;
  privTitle: string;
  privBody: string;
  plusKicker: string;
  plusTitle: string;
  plusBody: string;
  dlTitle: string;
  dlRequires: string;
  privacy: string;
  support: string;
};

const en: WrenCopy = {
  metaTitle: "Wren Words: vocabulary, review and AI chat for language learners",
  metaDescription:
    "Keep the words and sentences you learn, review them before you forget, and practice them in conversation with an AI. For iPhone, iPad and Mac. No account, no ads.",
  navDownload: "Download",
  heroKicker: "Language notes · iPhone, iPad & Mac",
  heroTitleA: "Your own vocabulary,",
  heroTitleB: "kept.",
  heroSub:
    "What you learn in an AI chat scrolls away. Wren Words keeps it as your own vocabulary and sentence notes, and brings each one back for review before you forget.",
  spec: ["Vocabulary & Sentence Notes", "Spaced repetition", "Explained in your language", "No account", "No ads"],
  featKicker: "What it does",
  featTitle: "Keep it, review it, use it.",
  features: [
    { t: "Words you choose.", b: "Save a word with its meaning, pronunciation and examples, and file it in a folder. You decide what goes in." },
    { t: "Review before you forget.", b: "Flashcards come back on a spaced schedule, so your time goes to what is slipping and not to what you already know." },
    { t: "Whole sentences, too.", b: "Type what you want to say in your own language and get a natural way to say it. Sentence Notes keeps the two side by side." },
    { t: "Talk to practice what you saved.", b: "Choose Daily Talk, Roleplay, Read & Talk or Job Interview, and speak or type. Wren points out what to fix and why, in your language, and suggests phrases you can add to your notes. AI can make mistakes, so check anything important." },
    { t: "Today, in one place.", b: "See what is due, your streak, and the word of the day. Daily and weekly Recaps show what you practiced and what to focus on next." },
  ],
  macKicker: "On the Mac",
  macTitle: "More room to read and write.",
  macBody:
    "The Mac app has the same notes, review and conversation. It adds a menu bar item, global shortcuts, and an optional on-device Whisper model for transcription.",
  langKicker: "Languages",
  langTitle: "Seven languages, explained in yours.",
  langBody:
    "Learn any of the seven, with explanations in the one you already speak. Absolute beginners are welcome, and each language you study gets its own profile. Languages marked Beta have had less testing.",
  beta: "Beta",
  aiKicker: "The AI",
  aiTitle: "Two ways to connect it.",
  aiCards: [
    { t: "Apple Intelligence", b: "On supported devices with iOS, iPadOS or macOS 27 or later, Wren Words uses Apple's Private Cloud Compute. There is no key to enter and nothing to set up. Apple sets a daily limit." },
    { t: "Your own API key", b: "On other devices, connect a key from Claude, Gemini or ChatGPT. The provider bills you directly, under your own account." },
  ],
  aiNote: "Without either one, the notes you saved and your reviews still work.",
  privKicker: "Your data",
  privTitle: "No account, no ads, no tracking.",
  privBody:
    "Your notes and progress are stored on your device, and DOIE does not receive them. When you use the AI, the text it needs goes directly to Apple or to the provider you chose. Audio is never sent to the AI provider, and by default speech is recognized on your device.",
  plusKicker: "Wren Plus",
  plusTitle: "Every learning feature is free.",
  plusBody:
    "Wren Plus is an optional one-time purchase, not a subscription. It adds iCloud sync and three extra themes. One purchase covers iPhone, iPad and Mac.",
  dlTitle: "Start with one word.",
  dlRequires: "Requires iOS, iPadOS or macOS 26 or later",
  privacy: "Privacy",
  support: "Support",
};

const ko: WrenCopy = {
  metaTitle: "Wren Words: 단어장, 복습, AI 대화로 하는 외국어 학습 노트",
  metaDescription:
    "배운 단어와 문장을 내 노트에 남기고, 잊기 전에 복습하고, AI와 대화하며 연습해요. iPhone, iPad, Mac에서 쓸 수 있어요. 계정도 광고도 없어요.",
  navDownload: "다운로드",
  heroKicker: "외국어 학습 노트 · iPhone, iPad, Mac",
  heroTitleA: "나만의 단어장,",
  heroTitleB: "계속 남아요.",
  heroSub:
    "AI와 대화하며 배운 건 대화창 속으로 흘러가 버려요. Wren Words는 그걸 내 단어장과 문장 노트로 남기고, 잊기 전에 다시 꺼내 줘요.",
  spec: ["단어장과 문장 노트", "간격 반복 복습", "내 언어로 설명", "계정 없음", "광고 없음"],
  featKicker: "하는 일",
  featTitle: "남기고, 복습하고, 써 봐요.",
  features: [
    { t: "내가 고른 단어만.", b: "단어를 뜻, 발음, 예문과 함께 저장하고 폴더로 정리해요. 무엇을 담을지는 내가 정해요." },
    { t: "잊기 전에 복습해요.", b: "카드가 간격을 두고 돌아와요. 이미 아는 것보다 잊히려는 것에 시간을 쓰게 돼요." },
    { t: "문장도 노트로.", b: "하고 싶은 말을 내 언어로 입력하면 자연스러운 표현을 알려 줘요. 문장 노트에 둘을 나란히 남겨 둬요." },
    { t: "저장한 표현을 대화로 연습해요.", b: "Daily Talk, Roleplay, Read & Talk, Job Interview 중에서 고르고, 말하거나 입력해요. 고칠 점과 이유를 내 언어로 알려 주고, 노트에 더할 표현을 골라 줘요. AI는 틀릴 수 있으니 중요한 내용은 한 번 더 확인하세요." },
    { t: "오늘 할 일은 한 곳에.", b: "오늘 복습할 카드, 연속 학습, 오늘의 단어가 모여 있어요. 일간·주간 돌아보기에서 무엇을 연습했고 무엇에 집중할지 볼 수 있어요." },
  ],
  macKicker: "Mac에서",
  macTitle: "넓은 화면에서 읽고 써요.",
  macBody:
    "Mac 앱에도 노트, 복습, 대화가 그대로 있어요. 여기에 메뉴 막대 항목, 전역 단축키, 기기 안에서 도는 Whisper 받아쓰기(선택)가 더해져요.",
  langKicker: "언어",
  langTitle: "일곱 개 언어를, 내 언어로 설명해요.",
  langBody:
    "일곱 개 언어 중 무엇이든, 내가 이미 쓰는 언어로 설명을 들으며 배워요. 왕초보도 괜찮아요. 공부하는 언어마다 프로필이 따로 있어요. 베타로 표시한 언어는 아직 테스트를 덜 거쳤어요.",
  beta: "베타",
  aiKicker: "AI 연결",
  aiTitle: "연결 방법은 두 가지예요.",
  aiCards: [
    { t: "Apple Intelligence", b: "iOS, iPadOS, macOS 27 이상의 지원 기기에서는 Apple의 Private Cloud Compute를 써요. 키를 넣거나 설정할 게 없어요. 하루 사용 한도는 Apple이 정해요." },
    { t: "내 API 키", b: "그 외 기기에서는 Claude, Gemini, ChatGPT의 API 키를 연결해요. 요금은 제공자가 내 계정으로 직접 청구해요." },
  ],
  aiNote: "둘 다 없어도 저장한 노트와 복습은 그대로 쓸 수 있어요.",
  privKicker: "내 데이터",
  privTitle: "계정도, 광고도, 추적도 없어요.",
  privBody:
    "노트와 진도는 내 기기에 저장되고, DOIE는 받지 않아요. AI를 쓸 때는 필요한 텍스트가 Apple이나 내가 고른 제공자에게 바로 전송돼요. 오디오는 AI 제공자에게 가지 않고, 기본 음성 인식은 기기 안에서 처리돼요.",
  plusKicker: "Wren Plus",
  plusTitle: "학습 기능은 모두 무료예요.",
  plusBody:
    "Wren Plus는 구독이 아니라 한 번만 결제하는 선택 구매예요. iCloud 동기화와 추가 테마 세 가지가 더해져요. 한 번 구매하면 iPhone, iPad, Mac에서 모두 쓸 수 있어요.",
  dlTitle: "단어 하나로 시작해요.",
  dlRequires: "iOS, iPadOS, macOS 26 이상 필요",
  privacy: "개인정보",
  support: "지원",
};

const es: WrenCopy = {
  metaTitle: "Wren Words: vocabulario, repaso y chat con IA para aprender idiomas",
  metaDescription:
    "Guarda las palabras y frases que aprendes, repásalas antes de olvidarlas y practícalas conversando con una IA. Para iPhone, iPad y Mac. Sin cuentas ni anuncios.",
  navDownload: "Descargar",
  heroKicker: "Notas de idiomas · iPhone, iPad y Mac",
  heroTitleA: "Tu propio vocabulario,",
  heroTitleB: "siempre ahí.",
  heroSub:
    "Lo que aprendes en un chat con IA se pierde en la conversación. Wren Words lo guarda como tu vocabulario y tus notas de frases, y te lo trae de vuelta para repasarlo antes de que se te olvide.",
  spec: ["Vocabulario y notas de frases", "Repetición espaciada", "Explicado en tu idioma", "Sin cuenta", "Sin anuncios"],
  featKicker: "Qué hace",
  featTitle: "Guarda, repasa y practica.",
  features: [
    { t: "Las palabras que tú eliges.", b: "Guarda una palabra con su significado, pronunciación y ejemplos, y organízala en una carpeta. Tú decides qué se guarda." },
    { t: "Repasa antes de olvidar.", b: "Las tarjetas vuelven a intervalos espaciados, así dedicas el tiempo a lo que se te escapa y no a lo que ya sabes." },
    { t: "También frases completas.", b: "Escribe en tu idioma lo que quieres decir y obtén una forma natural de decirlo. Las notas de frases guardan las dos juntas." },
    { t: "Conversa con lo que guardaste.", b: "Elige Daily Talk, Roleplay, Read & Talk o Job Interview, y habla o escribe. Wren te señala qué corregir y por qué, en tu idioma, y te sugiere frases para añadir a tus notas. La IA puede equivocarse: revisa lo importante." },
    { t: "Hoy, en un solo lugar.", b: "Mira qué toca repasar, tu racha y la palabra del día. Los resúmenes diarios y semanales muestran qué practicaste y en qué enfocarte después." },
  ],
  macKicker: "En el Mac",
  macTitle: "Más espacio para leer y escribir.",
  macBody:
    "La app para Mac tiene las mismas notas, repaso y conversación. Añade un icono en la barra de menús, atajos globales y un modelo Whisper opcional que transcribe en el dispositivo.",
  langKicker: "Idiomas",
  langTitle: "Siete idiomas, explicados en el tuyo.",
  langBody:
    "Aprende cualquiera de los siete con explicaciones en el idioma que ya hablas. También para principiantes absolutos, y con un perfil distinto para cada idioma que estudies. Los idiomas marcados como Beta se han probado menos.",
  beta: "Beta",
  aiKicker: "La IA",
  aiTitle: "Dos formas de conectarla.",
  aiCards: [
    { t: "Apple Intelligence", b: "En dispositivos compatibles con iOS, iPadOS o macOS 27 o posterior, Wren Words usa Private Cloud Compute de Apple. No hay que introducir ninguna clave ni configurar nada. Apple fija un límite diario." },
    { t: "Tu propia clave de API", b: "En otros dispositivos, conecta una clave de Claude, Gemini o ChatGPT. El proveedor te cobra directamente en tu propia cuenta." },
  ],
  aiNote: "Sin ninguna de las dos, tus notas guardadas y tus repasos siguen funcionando.",
  privKicker: "Tus datos",
  privTitle: "Sin cuentas, sin anuncios, sin rastreo.",
  privBody:
    "Tus notas y tu progreso se guardan en tu dispositivo y DOIE no los recibe. Cuando usas la IA, el texto necesario va directamente a Apple o al proveedor que elegiste. El audio nunca se envía al proveedor de IA y, por defecto, la voz se reconoce en tu dispositivo.",
  plusKicker: "Wren Plus",
  plusTitle: "Todas las funciones de aprendizaje son gratis.",
  plusBody:
    "Wren Plus es una compra única y opcional, no una suscripción. Añade la sincronización con iCloud y tres temas más. Una sola compra sirve para iPhone, iPad y Mac.",
  dlTitle: "Empieza con una palabra.",
  dlRequires: "Requiere iOS, iPadOS o macOS 26 o posterior",
  privacy: "Privacidad",
  support: "Soporte",
};

const pt: WrenCopy = {
  metaTitle: "Wren Words: vocabulário, revisão e chat com IA para aprender idiomas",
  metaDescription:
    "Guarde as palavras e frases que você aprende, revise antes de esquecer e pratique conversando com uma IA. Para iPhone, iPad e Mac. Sem conta e sem anúncios.",
  navDownload: "Baixar",
  heroKicker: "Notas de idiomas · iPhone, iPad e Mac",
  heroTitleA: "Seu próprio vocabulário,",
  heroTitleB: "sempre com você.",
  heroSub:
    "O que você aprende num chat com IA se perde na conversa. O Wren Words guarda isso no seu vocabulário e nas suas notas de frases, e traz tudo de volta para revisão antes que você esqueça.",
  spec: ["Vocabulário e notas de frases", "Repetição espaçada", "Explicado no seu idioma", "Sem conta", "Sem anúncios"],
  featKicker: "O que faz",
  featTitle: "Guarde, revise e pratique.",
  features: [
    { t: "As palavras que você escolhe.", b: "Salve uma palavra com significado, pronúncia e exemplos, e organize numa pasta. Você decide o que entra." },
    { t: "Revise antes de esquecer.", b: "Os cartões voltam em intervalos espaçados, então seu tempo vai para o que está escapando, e não para o que você já sabe." },
    { t: "Frases inteiras também.", b: "Escreva no seu idioma o que quer dizer e receba um jeito natural de dizer. As notas de frases guardam os dois lado a lado." },
    { t: "Converse com o que você salvou.", b: "Escolha Daily Talk, Roleplay, Read & Talk ou Job Interview, e fale ou digite. O Wren aponta o que corrigir e por quê, no seu idioma, e sugere frases para adicionar às suas notas. A IA pode errar, então confira o que for importante." },
    { t: "Hoje, num só lugar.", b: "Veja o que revisar, sua sequência e a palavra do dia. Os resumos diários e semanais mostram o que você praticou e no que focar depois." },
  ],
  macKicker: "No Mac",
  macTitle: "Mais espaço para ler e escrever.",
  macBody:
    "O app para Mac tem as mesmas notas, revisão e conversa. Ele acrescenta um item na barra de menus, atalhos globais e um modelo Whisper opcional que transcreve no próprio dispositivo.",
  langKicker: "Idiomas",
  langTitle: "Sete idiomas, explicados no seu.",
  langBody:
    "Aprenda qualquer um dos sete com explicações no idioma que você já fala. Iniciantes absolutos são bem-vindos, e cada idioma que você estuda tem seu próprio perfil. Os idiomas marcados como Beta foram menos testados.",
  beta: "Beta",
  aiKicker: "A IA",
  aiTitle: "Duas formas de conectar.",
  aiCards: [
    { t: "Apple Intelligence", b: "Em dispositivos compatíveis com iOS, iPadOS ou macOS 27 ou posterior, o Wren Words usa o Private Cloud Compute da Apple. Não há chave para inserir nem nada para configurar. A Apple define um limite diário." },
    { t: "Sua própria chave de API", b: "Em outros dispositivos, conecte uma chave do Claude, Gemini ou ChatGPT. O provedor cobra diretamente na sua própria conta." },
  ],
  aiNote: "Sem nenhuma das duas, suas notas salvas e suas revisões continuam funcionando.",
  privKicker: "Seus dados",
  privTitle: "Sem conta, sem anúncios, sem rastreamento.",
  privBody:
    "Suas notas e seu progresso ficam no seu dispositivo, e a DOIE não os recebe. Quando você usa a IA, o texto necessário vai direto para a Apple ou para o provedor que você escolheu. O áudio nunca é enviado ao provedor de IA e, por padrão, a fala é reconhecida no seu dispositivo.",
  plusKicker: "Wren Plus",
  plusTitle: "Todos os recursos de aprendizado são grátis.",
  plusBody:
    "O Wren Plus é uma compra única e opcional, não uma assinatura. Ele acrescenta a sincronização com iCloud e três temas extras. Uma compra vale para iPhone, iPad e Mac.",
  dlTitle: "Comece com uma palavra.",
  dlRequires: "Requer iOS, iPadOS ou macOS 26 ou posterior",
  privacy: "Privacidade",
  support: "Suporte",
};

const ja: WrenCopy = {
  metaTitle: "Wren Words：単語帳、復習、AIとの会話で続ける語学ノート",
  metaDescription:
    "覚えたい単語と文をノートに残し、忘れる前に復習し、AIとの会話で練習できます。iPhone、iPad、Mac対応。アカウントも広告もありません。",
  navDownload: "ダウンロード",
  heroKicker: "語学ノート · iPhone、iPad、Mac",
  heroTitleA: "自分だけの単語帳が、",
  heroTitleB: "ずっと残る。",
  heroSub:
    "AIとのチャットで学んだことは、会話の中に流れていきます。Wren Wordsはそれを自分の単語帳と文ノートに残し、忘れる前に復習として戻してくれます。",
  spec: ["単語帳と文ノート", "間隔反復", "自分の言語で解説", "アカウント不要", "広告なし"],
  featKicker: "できること",
  featTitle: "残して、復習して、使ってみる。",
  features: [
    { t: "自分で選んだ単語を。", b: "単語を意味、発音、例文と一緒に保存し、フォルダに整理できます。何を残すかは自分で決めます。" },
    { t: "忘れる前に復習。", b: "カードは間隔をあけて戻ってきます。もう知っているものより、忘れかけているものに時間を使えます。" },
    { t: "文もまるごとノートに。", b: "言いたいことを自分の言語で入力すると、自然な言い方がわかります。文ノートには二つを並べて残せます。" },
    { t: "保存した表現を会話で練習。", b: "Daily Talk、Roleplay、Read & Talk、Job Interviewから選び、話しても入力してもかまいません。直すところとその理由を自分の言語で伝え、ノートに加えられる表現も提案します。AIは間違えることがあるので、大切な内容は確認してください。" },
    { t: "今日やることを一か所に。", b: "復習するカード、連続学習、今日の単語がまとまっています。毎日と毎週の振り返りで、練習した内容と次に集中したい点がわかります。" },
  ],
  macKicker: "Macで",
  macTitle: "広い画面で、読んで書く。",
  macBody:
    "Mac版にも同じノート、復習、会話があります。さらにメニューバー項目、グローバルショートカット、デバイス上で文字起こしするWhisperモデル（任意）が加わります。",
  langKicker: "言語",
  langTitle: "7つの言語を、自分の言語で。",
  langBody:
    "7つの言語のどれでも、すでに話せる言語の解説で学べます。まったくの初心者でも大丈夫です。学ぶ言語ごとにプロフィールが分かれます。ベータと書かれた言語は、まだテストが十分ではありません。",
  beta: "ベータ",
  aiKicker: "AIの接続",
  aiTitle: "接続方法は2つ。",
  aiCards: [
    { t: "Apple Intelligence", b: "iOS、iPadOS、macOS 27以降の対応デバイスでは、AppleのPrivate Cloud Computeを使います。キーの入力も設定も必要ありません。1日の利用上限はAppleが定めます。" },
    { t: "自分のAPIキー", b: "そのほかのデバイスでは、Claude、Gemini、ChatGPTのAPIキーを接続します。料金は提供元から自分のアカウントに直接請求されます。" },
  ],
  aiNote: "どちらもない場合でも、保存したノートと復習は使えます。",
  privKicker: "あなたのデータ",
  privTitle: "アカウントも、広告も、追跡もありません。",
  privBody:
    "ノートと進み具合はデバイスに保存され、DOIEが受け取ることはありません。AIを使うときは、必要なテキストがAppleまたは選んだ提供元に直接送られます。音声がAIの提供元に送られることはなく、標準の音声認識はデバイス上で行われます。",
  plusKicker: "Wren Plus",
  plusTitle: "学習機能はすべて無料です。",
  plusBody:
    "Wren Plusはサブスクリプションではなく、任意の買い切りです。iCloud同期と3つの追加テーマが使えます。一度の購入でiPhone、iPad、Macに対応します。",
  dlTitle: "まずは一語から。",
  dlRequires: "iOS、iPadOS、macOS 26以降が必要です",
  privacy: "プライバシー",
  support: "サポート",
};

const fr: WrenCopy = {
  metaTitle: "Wren Words : vocabulaire, révision et chat avec une IA pour apprendre les langues",
  metaDescription:
    "Garde les mots et les phrases que tu apprends, révise-les avant de les oublier et pratique en discutant avec une IA. Pour iPhone, iPad et Mac. Sans compte ni publicité.",
  navDownload: "Télécharger",
  heroKicker: "Notes de langue · iPhone, iPad et Mac",
  heroTitleA: "Ton propre vocabulaire,",
  heroTitleB: "bien gardé.",
  heroSub:
    "Ce que tu apprends dans un chat avec une IA se perd au fil de la conversation. Wren Words le garde dans ton vocabulaire et tes notes de phrases, et te le ramène en révision avant que tu l'oublies.",
  spec: ["Vocabulaire et notes de phrases", "Répétition espacée", "Expliqué dans ta langue", "Sans compte", "Sans publicité"],
  featKicker: "Ce que ça fait",
  featTitle: "Garde, révise, pratique.",
  features: [
    { t: "Les mots que tu choisis.", b: "Enregistre un mot avec son sens, sa prononciation et des exemples, puis range-le dans un dossier. C'est toi qui décides de ce qui entre." },
    { t: "Révise avant d'oublier.", b: "Les cartes reviennent à intervalles espacés : ton temps va à ce qui t'échappe, pas à ce que tu sais déjà." },
    { t: "Des phrases entières aussi.", b: "Écris dans ta langue ce que tu veux dire et obtiens une façon naturelle de le dire. Les notes de phrases gardent les deux côte à côte." },
    { t: "Pratique ce que tu as gardé.", b: "Choisis Daily Talk, Roleplay, Read & Talk ou Job Interview, puis parle ou écris. Wren t'indique quoi corriger et pourquoi, dans ta langue, et te propose des expressions à ajouter à tes notes. L'IA peut se tromper : vérifie ce qui est important." },
    { t: "Aujourd'hui, au même endroit.", b: "Vois ce qu'il y a à réviser, ta série et le mot du jour. Les bilans du jour et de la semaine montrent ce que tu as pratiqué et sur quoi te concentrer ensuite." },
  ],
  macKicker: "Sur Mac",
  macTitle: "Plus de place pour lire et écrire.",
  macBody:
    "L'app Mac a les mêmes notes, la même révision et la même conversation. Elle ajoute un élément dans la barre des menus, des raccourcis globaux et un modèle Whisper facultatif qui transcrit sur l'appareil.",
  langKicker: "Langues",
  langTitle: "Sept langues, expliquées dans la tienne.",
  langBody:
    "Apprends n'importe laquelle des sept, avec des explications dans la langue que tu parles déjà. Les grands débutants sont les bienvenus, et chaque langue étudiée a son propre profil. Les langues marquées Bêta ont été moins testées.",
  beta: "Bêta",
  aiKicker: "L'IA",
  aiTitle: "Deux façons de la connecter.",
  aiCards: [
    { t: "Apple Intelligence", b: "Sur les appareils compatibles avec iOS, iPadOS ou macOS 27 ou version ultérieure, Wren Words utilise Private Cloud Compute d'Apple. Aucune clé à saisir, rien à configurer. Apple fixe une limite quotidienne." },
    { t: "Ta propre clé API", b: "Sur les autres appareils, connecte une clé de Claude, Gemini ou ChatGPT. Le fournisseur te facture directement, sur ton propre compte." },
  ],
  aiNote: "Sans l'une ni l'autre, tes notes enregistrées et tes révisions fonctionnent toujours.",
  privKicker: "Tes données",
  privTitle: "Sans compte, sans publicité, sans suivi.",
  privBody:
    "Tes notes et ta progression sont stockées sur ton appareil, et DOIE ne les reçoit pas. Quand tu utilises l'IA, le texte nécessaire va directement à Apple ou au fournisseur que tu as choisi. L'audio n'est jamais envoyé au fournisseur d'IA et, par défaut, la voix est reconnue sur ton appareil.",
  plusKicker: "Wren Plus",
  plusTitle: "Toutes les fonctions d'apprentissage sont gratuites.",
  plusBody:
    "Wren Plus est un achat unique et facultatif, pas un abonnement. Il ajoute la synchronisation iCloud et trois thèmes supplémentaires. Un seul achat vaut pour iPhone, iPad et Mac.",
  dlTitle: "Commence par un mot.",
  dlRequires: "Nécessite iOS, iPadOS ou macOS 26 ou version ultérieure",
  privacy: "Confidentialité",
  support: "Assistance",
};

const it: WrenCopy = {
  metaTitle: "Wren Words: vocabolario, ripasso e chat con l'IA per imparare le lingue",
  metaDescription:
    "Conserva le parole e le frasi che impari, ripassale prima di dimenticarle e fai pratica conversando con un'IA. Per iPhone, iPad e Mac. Senza account e senza pubblicità.",
  navDownload: "Scarica",
  heroKicker: "Note di lingua · iPhone, iPad e Mac",
  heroTitleA: "Il tuo vocabolario,",
  heroTitleB: "sempre lì.",
  heroSub:
    "Quello che impari in una chat con l'IA si perde nella conversazione. Wren Words lo conserva nel tuo vocabolario e nelle tue note di frasi, e te lo ripropone per il ripasso prima che tu lo dimentichi.",
  spec: ["Vocabolario e note di frasi", "Ripetizione dilazionata", "Spiegato nella tua lingua", "Senza account", "Senza pubblicità"],
  featKicker: "Cosa fa",
  featTitle: "Conserva, ripassa, fai pratica.",
  features: [
    { t: "Le parole che scegli tu.", b: "Salva una parola con significato, pronuncia ed esempi, e mettila in una cartella. Decidi tu cosa conservare." },
    { t: "Ripassa prima di dimenticare.", b: "Le carte tornano a intervalli dilazionati, così dedichi il tempo a ciò che ti sfugge e non a ciò che sai già." },
    { t: "Anche frasi intere.", b: "Scrivi nella tua lingua quello che vuoi dire e ottieni un modo naturale per dirlo. Le note di frasi li tengono uno accanto all'altro." },
    { t: "Conversa con quello che hai salvato.", b: "Scegli Daily Talk, Roleplay, Read & Talk o Job Interview, e parla o scrivi. Wren ti indica cosa correggere e perché, nella tua lingua, e ti suggerisce espressioni da aggiungere alle note. L'IA può sbagliare: controlla le cose importanti." },
    { t: "Oggi, in un solo posto.", b: "Vedi cosa c'è da ripassare, la tua serie e la parola del giorno. I riepiloghi giornalieri e settimanali mostrano cosa hai praticato e su cosa concentrarti dopo." },
  ],
  macKicker: "Sul Mac",
  macTitle: "Più spazio per leggere e scrivere.",
  macBody:
    "L'app per Mac ha le stesse note, lo stesso ripasso e la stessa conversazione. Aggiunge un elemento nella barra dei menu, scorciatoie globali e un modello Whisper facoltativo che trascrive sul dispositivo.",
  langKicker: "Lingue",
  langTitle: "Sette lingue, spiegate nella tua.",
  langBody:
    "Impara una qualsiasi delle sette, con spiegazioni nella lingua che parli già. Vanno bene anche i principianti assoluti, e ogni lingua che studi ha il suo profilo. Le lingue indicate come Beta sono state testate meno.",
  beta: "Beta",
  aiKicker: "L'IA",
  aiTitle: "Due modi per collegarla.",
  aiCards: [
    { t: "Apple Intelligence", b: "Sui dispositivi compatibili con iOS, iPadOS o macOS 27 o versioni successive, Wren Words usa Private Cloud Compute di Apple. Nessuna chiave da inserire e niente da configurare. Apple stabilisce un limite giornaliero." },
    { t: "La tua chiave API", b: "Sugli altri dispositivi, collega una chiave di Claude, Gemini o ChatGPT. Il fornitore ti addebita i costi direttamente sul tuo account." },
  ],
  aiNote: "Anche senza nessuna delle due, le note salvate e il ripasso continuano a funzionare.",
  privKicker: "I tuoi dati",
  privTitle: "Niente account, pubblicità o tracciamento.",
  privBody:
    "Le tue note e i tuoi progressi restano salvati sul dispositivo e DOIE non li riceve. Quando usi l'IA, il testo necessario va direttamente ad Apple o al fornitore che hai scelto. L'audio non viene mai inviato al fornitore di IA e, di norma, la voce viene riconosciuta sul dispositivo.",
  plusKicker: "Wren Plus",
  plusTitle: "Tutte le funzioni di studio sono gratuite.",
  plusBody:
    "Wren Plus è un acquisto unico e facoltativo, non un abbonamento. Aggiunge la sincronizzazione iCloud e tre temi in più. Un solo acquisto vale per iPhone, iPad e Mac.",
  dlTitle: "Inizia con una parola.",
  dlRequires: "Richiede iOS, iPadOS o macOS 26 o versioni successive",
  privacy: "Privacy",
  support: "Assistenza",
};

export const COPY: Record<Lang, WrenCopy> = { en, ko, es, pt, ja, fr, it };
