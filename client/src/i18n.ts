// nda-i18n-18-v1: 18言語対応。最初（初回モーダル）と設定で変更でき、
// 端末に保存される。主要UI（下部ナビ・上部アイコン・設定・最初画面）は
// この辞書で切り替わる。カード名・わざ名など固有名詞は元のまま。
import { useEffect, useState } from "react";

export const LANGUAGES = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "ko", label: "한국어" },
  { code: "es", label: "Español" },
  { code: "pt", label: "Português" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "it", label: "Italiano" },
  { code: "ru", label: "Русский" },
  { code: "ar", label: "العربية" },
  { code: "hi", label: "हिन्दी" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "th", label: "ภาษาไทย" },
  { code: "tr", label: "Türkçe" },
  { code: "nl", label: "Nederlands" },
] as const;
export type LangCode = (typeof LANGUAGES)[number]["code"];
const KEY = "nda-language-v1";
export function getLanguage(): LangCode {
  try {
    const v = localStorage.getItem(KEY);
    if (v && LANGUAGES.some((l) => l.code === v)) return v as LangCode;
  } catch { /* ignore */ }
  return "ja";
}
export function hasChosenLanguage(): boolean {
  try { return !!localStorage.getItem(KEY); } catch { return false; }
}
export function setLanguage(code: LangCode): LangCode {
  try { localStorage.setItem(KEY, code); } catch { /* ignore */ }
  try { document.documentElement.lang = code; } catch { /* ignore */ }
  window.dispatchEvent(new Event("nda-language"));
  return code;
}
export function useLanguage(): [LangCode, (c: LangCode) => void] {
  const [lang, setLang] = useState<LangCode>(() => getLanguage());
  useEffect(() => {
    const on = () => setLang(getLanguage());
    window.addEventListener("nda-language", on);
    try { document.documentElement.lang = getLanguage(); } catch { /* ignore */ }
    return () => window.removeEventListener("nda-language", on);
  }, []);
  return [lang, (c) => setLang(setLanguage(c))];
}

type Dict = Record<string, string>;
const ja: Dict = {
  settings: "設定", language: "言語", sound: "サウンド", master: "マスター音量", music: "音楽", se: "効果音",
  homeBg: "ホーム背景", homeBgm: "ホームBGM", kourin: "降臨", gacha: "ガチャ", solo: "ソロプレイ",
  battle: "バトル", cards: "カード", shop: "ショップ", share: "共有", mail: "メール", password: "あいことば",
  mission: "ミッション", friend: "フレンド", chooseLanguage: "言語を選んでね", decide: "これで始める",
  laterChange: "あとで設定から変えられるよ。", ticket: "ガチャチケット", cardCount: "カード",
};
const en: Dict = {
  settings: "Settings", language: "Language", sound: "Sound", master: "Master volume", music: "Music", se: "Sound effects",
  homeBg: "Home background", homeBgm: "Home BGM", kourin: "Raid", gacha: "Gacha", solo: "Solo",
  battle: "Battle", cards: "Cards", shop: "Shop", share: "Share", mail: "Mail", password: "Password",
  mission: "Missions", friend: "Friends", chooseLanguage: "Choose your language", decide: "Start",
  laterChange: "You can change it later in Settings.", ticket: "Gacha tickets", cardCount: "Cards",
};
const DICTS: Record<string, Dict> = {
  ja, en,
  "zh-CN": { settings: "设置", language: "语言", sound: "声音", master: "主音量", music: "音乐", se: "音效", homeBg: "主页背景", homeBgm: "主页BGM", kourin: "降临", gacha: "扭蛋", solo: "单人", battle: "对战", cards: "卡牌", shop: "商店", share: "分享", mail: "邮件", password: "口令", mission: "任务", friend: "好友", chooseLanguage: "选择语言", decide: "开始", laterChange: "之后可在设置中更改。", ticket: "扭蛋券", cardCount: "卡牌" },
  "zh-TW": { settings: "設定", language: "語言", sound: "聲音", master: "主音量", music: "音樂", se: "音效", homeBg: "主頁背景", homeBgm: "主頁BGM", kourin: "降臨", gacha: "扭蛋", solo: "單人", battle: "對戰", cards: "卡牌", shop: "商店", share: "分享", mail: "郵件", password: "口令", mission: "任務", friend: "好友", chooseLanguage: "選擇語言", decide: "開始", laterChange: "之後可在設定中更改。", ticket: "扭蛋券", cardCount: "卡牌" },
  ko: { settings: "설정", language: "언어", sound: "사운드", master: "마스터 볼륨", music: "음악", se: "효과음", homeBg: "홈 배경", homeBgm: "홈 BGM", kourin: "강림", gacha: "가챠", solo: "솔로", battle: "배틀", cards: "카드", shop: "상점", share: "공유", mail: "메일", password: "암호", mission: "미션", friend: "친구", chooseLanguage: "언어를 선택하세요", decide: "시작하기", laterChange: "나중에 설정에서 바꿀 수 있어요.", ticket: "가챠 티켓", cardCount: "카드" },
  es: { settings: "Ajustes", language: "Idioma", sound: "Sonido", master: "Volumen principal", music: "Música", se: "Efectos", homeBg: "Fondo", homeBgm: "BGM del hogar", kourin: "Incursión", gacha: "Gacha", solo: "Solo", battle: "Batalla", cards: "Cartas", shop: "Tienda", share: "Compartir", mail: "Correo", password: "Clave", mission: "Misiones", friend: "Amigos", chooseLanguage: "Elige tu idioma", decide: "Empezar", laterChange: "Puedes cambiarlo luego en Ajustes.", ticket: "Tickets", cardCount: "Cartas" },
  pt: { settings: "Configurações", language: "Idioma", sound: "Som", master: "Volume principal", music: "Música", se: "Efeitos", homeBg: "Fundo", homeBgm: "BGM inicial", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Batalha", cards: "Cartas", shop: "Loja", share: "Compartilhar", mail: "Correio", password: "Senha", mission: "Missões", friend: "Amigos", chooseLanguage: "Escolha o idioma", decide: "Começar", laterChange: "Você pode mudar depois nas Configurações.", ticket: "Tickets", cardCount: "Cartas" },
  fr: { settings: "Paramètres", language: "Langue", sound: "Son", master: "Volume principal", music: "Musique", se: "Effets", homeBg: "Fond", homeBgm: "BGM accueil", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Combat", cards: "Cartes", shop: "Boutique", share: "Partager", mail: "Courrier", password: "Mot de passe", mission: "Missions", friend: "Amis", chooseLanguage: "Choisis ta langue", decide: "Commencer", laterChange: "Tu pourras changer plus tard dans les Paramètres.", ticket: "Tickets", cardCount: "Cartes" },
  de: { settings: "Einstellungen", language: "Sprache", sound: "Ton", master: "Gesamtlautstärke", music: "Musik", se: "Effekte", homeBg: "Hintergrund", homeBgm: "Start-BGM", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Kampf", cards: "Karten", shop: "Shop", share: "Teilen", mail: "Post", password: "Passwort", mission: "Missionen", friend: "Freunde", chooseLanguage: "Sprache wählen", decide: "Starten", laterChange: "Später in den Einstellungen änderbar.", ticket: "Tickets", cardCount: "Karten" },
  it: { settings: "Impostazioni", language: "Lingua", sound: "Audio", master: "Volume principale", music: "Musica", se: "Effetti", homeBg: "Sfondo", homeBgm: "BGM home", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Battaglia", cards: "Carte", shop: "Negozio", share: "Condividi", mail: "Posta", password: "Password", mission: "Missioni", friend: "Amici", chooseLanguage: "Scegli la lingua", decide: "Inizia", laterChange: "Puoi cambiarla dopo nelle Impostazioni.", ticket: "Ticket", cardCount: "Carte" },
  ru: { settings: "Настройки", language: "Язык", sound: "Звук", master: "Общая громкость", music: "Музыка", se: "Эффекты", homeBg: "Фон", homeBgm: "BGM дома", kourin: "Рейд", gacha: "Гача", solo: "Соло", battle: "Бой", cards: "Карты", shop: "Магазин", share: "Поделиться", mail: "Почта", password: "Пароль", mission: "Задания", friend: "Друзья", chooseLanguage: "Выберите язык", decide: "Начать", laterChange: "Позже можно изменить в Настройках.", ticket: "Билеты", cardCount: "Карты" },
  ar: { settings: "الإعدادات", language: "اللغة", sound: "الصوت", master: "مستوى الصوت", music: "الموسيقى", se: "المؤثرات", homeBg: "الخلفية", homeBgm: "موسيقى البداية", kourin: "غارة", gacha: "غاتشا", solo: "فردي", battle: "معركة", cards: "البطاقات", shop: "المتجر", share: "مشاركة", mail: "البريد", password: "كلمة السر", mission: "المهام", friend: "الأصدقاء", chooseLanguage: "اختر لغتك", decide: "ابدأ", laterChange: "يمكنك التغيير لاحقًا من الإعدادات.", ticket: "التذاكر", cardCount: "البطاقات" },
  hi: { settings: "सेटिंग्स", language: "भाषा", sound: "ध्वनि", master: "मुख्य वॉल्यूम", music: "संगीत", se: "ध्वनि प्रभाव", homeBg: "होम पृष्ठभूमि", homeBgm: "होम BGM", kourin: "रेड", gacha: "गाचा", solo: "सोलो", battle: "युद्ध", cards: "कार्ड", shop: "दुकान", share: "साझा करें", mail: "मेल", password: "पासवर्ड", mission: "मिशन", friend: "दोस्त", chooseLanguage: "अपनी भाषा चुनें", decide: "शुरू करें", laterChange: "बाद में सेटिंग्स से बदल सकते हैं।", ticket: "टिकट", cardCount: "कार्ड" },
  id: { settings: "Pengaturan", language: "Bahasa", sound: "Suara", master: "Volume utama", music: "Musik", se: "Efek suara", homeBg: "Latar beranda", homeBgm: "BGM beranda", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Pertarungan", cards: "Kartu", shop: "Toko", share: "Bagikan", mail: "Surat", password: "Kata sandi", mission: "Misi", friend: "Teman", chooseLanguage: "Pilih bahasa", decide: "Mulai", laterChange: "Bisa diubah nanti di Pengaturan.", ticket: "Tiket", cardCount: "Kartu" },
  vi: { settings: "Cài đặt", language: "Ngôn ngữ", sound: "Âm thanh", master: "Âm lượng chính", music: "Nhạc", se: "Hiệu ứng", homeBg: "Hình nền", homeBgm: "BGM chính", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Chiến đấu", cards: "Thẻ", shop: "Cửa hàng", share: "Chia sẻ", mail: "Thư", password: "Mật khẩu", mission: "Nhiệm vụ", friend: "Bạn bè", chooseLanguage: "Chọn ngôn ngữ", decide: "Bắt đầu", laterChange: "Có thể đổi sau trong Cài đặt.", ticket: "Vé", cardCount: "Thẻ" },
  th: { settings: "การตั้งค่า", language: "ภาษา", sound: "เสียง", master: "ระดับเสียงหลัก", music: "เพลง", se: "เอฟเฟกต์เสียง", homeBg: "พื้นหลัง", homeBgm: "BGM หน้าแรก", kourin: "เรด", gacha: "กาชา", solo: "เดี่ยว", battle: "ต่อสู้", cards: "การ์ด", shop: "ร้านค้า", share: "แชร์", mail: "จดหมาย", password: "รหัสผ่าน", mission: "ภารกิจ", friend: "เพื่อน", chooseLanguage: "เลือกภาษา", decide: "เริ่ม", laterChange: "เปลี่ยนภายหลังได้ในการตั้งค่า", ticket: "ตั๋ว", cardCount: "การ์ด" },
  tr: { settings: "Ayarlar", language: "Dil", sound: "Ses", master: "Ana ses", music: "Müzik", se: "Efektler", homeBg: "Arka plan", homeBgm: "Ana BGM", kourin: "Baskın", gacha: "Gacha", solo: "Solo", battle: "Savaş", cards: "Kartlar", shop: "Mağaza", share: "Paylaş", mail: "Posta", password: "Parola", mission: "Görevler", friend: "Arkadaşlar", chooseLanguage: "Dilini seç", decide: "Başla", laterChange: "Sonra Ayarlar'dan değiştirebilirsin.", ticket: "Biletler", cardCount: "Kartlar" },
  nl: { settings: "Instellingen", language: "Taal", sound: "Geluid", master: "Hoofdvolume", music: "Muziek", se: "Effecten", homeBg: "Achtergrond", homeBgm: "Home-BGM", kourin: "Raid", gacha: "Gacha", solo: "Solo", battle: "Gevecht", cards: "Kaarten", shop: "Winkel", share: "Delen", mail: "Post", password: "Wachtwoord", mission: "Missies", friend: "Vrienden", chooseLanguage: "Kies je taal", decide: "Starten", laterChange: "Later te wijzigen in Instellingen.", ticket: "Tickets", cardCount: "Kaarten" },
};
export function t(lang: LangCode, key: string): string {
  return DICTS[lang]?.[key] ?? DICTS.en[key] ?? ja[key] ?? key;
}
