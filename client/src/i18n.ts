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
  return t2(lang, key);
}

// nda-i18n-major-v2: 主要画面（ガチャ/カード/バトル入口/ショップ/
// ミッション/フレンド/メール・あいことば/チュートリアル/LRチュリア/
// 共有）の辞書拡充。短いラベルは全18言語、文章は en/zh-CN/zh-TW/ko
// を用意し他言語は en に寄せる。カード名・わざ名など固有名詞は
// 辞書に入れず元のまま。直書きJSXは下のDOM配線が表示時に置換する
// （React再描画で日本語に戻ってもMutationObserverが再適用）。
const LANG_ORDER: LangCode[] = ["ja","en","zh-CN","zh-TW","ko","es","pt","fr","de","it","ru","ar","hi","id","vi","th","tr","nl"];
const EXTRA: Record<string, string[]> = {
 "titlePurpose": ["名前を入れてカードを作って戦う","Enter a name, make a card, and battle!","输入名字，制作卡牌来对战！","輸入名字，製作卡牌來對戰！","이름을 넣어 카드를 만들고 배틀!","¡Escribe un nombre, crea una carta y lucha!","Digite um nome, crie uma carta e batalhe!","Entre un nom, crée une carte et combats !","Name eingeben, Karte erstellen und kämpfen!","Inserisci un nome, crea una carta e combatti!","Введи имя, создай карту и сражайся!","أدخل اسمًا واصنع بطاقة وقاتل!","नाम डालो, कार्ड बनाओ और लड़ो!","Masukkan nama, buat kartu, dan bertarung!","Nhập tên, tạo thẻ và chiến đấu!","ใส่ชื่อ สร้างการ์ด แล้วต่อสู้!","İsim gir, kart oluştur ve savaş!","Voer een naam in, maak een kaart en vecht!"],
 "fightNow": ["戦う","Battle!","对战！","對戰！","배틀!","¡Luchar!","Batalhar!","Combattre !","Kämpfen!","Combatti!","В бой!","قاتل!","लड़ो!","Bertarung!","Chiến đấu!","ต่อสู้!","Savaş!","Vecht!"],
 "monster": [
  "モンスター",
  "Monster",
  "怪兽",
  "怪獸",
  "몬스터",
  "Monstruo",
  "Monstro",
  "Monstre",
  "Monster",
  "Mostro",
  "Монстр",
  "وحش",
  "राक्षस",
  "Monster",
  "Quái vật",
  "มอนสเตอร์",
  "Canavar",
  "Monster"
 ],
 "item": [
  "アイテム",
  "Item",
  "道具",
  "道具",
  "아이템",
  "Objeto",
  "Item",
  "Objet",
  "Item",
  "Oggetto",
  "Предмет",
  "عنصر",
  "वस्तु",
  "Item",
  "Vật phẩm",
  "ไอเทม",
  "Eşya",
  "Item"
 ],
 "qrReader": [
  "QRリーダー",
  "QR reader",
  "二维码读取",
  "QR碼讀取",
  "QR 리더",
  "Lector QR",
  "Leitor QR",
  "Lecteur QR",
  "QR-Leser",
  "Lettore QR",
  "QR-сканер",
  "قارئ QR",
  "QR रीडर",
  "Pembaca QR",
  "Đọc QR",
  "อ่าน QR",
  "QR okuyucu",
  "QR-lezer"
 ],
 "enterName": [
  "名前を入力してね",
  "Enter a name",
  "输入名字",
  "輸入名字",
  "이름을 입력해줘",
  "Escribe un nombre",
  "Digite um nome",
  "Entre un nom",
  "Namen eingeben",
  "Inserisci un nome",
  "Введите имя",
  "أدخل اسمًا",
  "नाम लिखें",
  "Masukkan nama",
  "Nhập tên",
  "ใส่ชื่อ",
  "Bir isim yaz",
  "Voer een naam in"
 ],
 "spin": [
  "回せ！",
  "Spin!",
  "转起来！",
  "轉起來！",
  "돌려!",
  "¡Gira!",
  "Gire!",
  "Tourne !",
  "Drehen!",
  "Gira!",
  "Крути!",
  "أدر!",
  "घुमाओ!",
  "Putar!",
  "Quay!",
  "หมุน!",
  "Çevir!",
  "Draai!"
 ],
 "clear": [
  "消す",
  "Clear",
  "清除",
  "清除",
  "지우기",
  "Borrar",
  "Limpar",
  "Effacer",
  "Löschen",
  "Cancella",
  "Стереть",
  "مسح",
  "मिटाएँ",
  "Hapus",
  "Xóa",
  "ลบ",
  "Sil",
  "Wissen"
 ],
 "close": [
  "閉じる",
  "Close",
  "关闭",
  "關閉",
  "닫기",
  "Cerrar",
  "Fechar",
  "Fermer",
  "Schließen",
  "Chiudi",
  "Закрыть",
  "إغلاق",
  "बंद करें",
  "Tutup",
  "Đóng",
  "ปิด",
  "Kapat",
  "Sluiten"
 ],
 "save": [
  "保存",
  "Save",
  "保存",
  "儲存",
  "저장",
  "Guardar",
  "Salvar",
  "Enregistrer",
  "Speichern",
  "Salva",
  "Сохранить",
  "حفظ",
  "सहेजें",
  "Simpan",
  "Lưu",
  "บันทึก",
  "Kaydet",
  "Opslaan"
 ],
 "delete": [
  "削除",
  "Delete",
  "删除",
  "刪除",
  "삭제",
  "Eliminar",
  "Excluir",
  "Supprimer",
  "Löschen",
  "Elimina",
  "Удалить",
  "حذف",
  "हटाएँ",
  "Hapus",
  "Xóa",
  "ลบ",
  "Sil",
  "Verwijderen"
 ],
 "details": [
  "詳細",
  "Details",
  "详情",
  "詳情",
  "상세",
  "Detalles",
  "Detalhes",
  "Détails",
  "Details",
  "Dettagli",
  "Подробности",
  "التفاصيل",
  "विवरण",
  "Detail",
  "Chi tiết",
  "รายละเอียด",
  "Detaylar",
  "Details"
 ],
 "preview": [
  "プレビュー",
  "Preview",
  "预览",
  "預覽",
  "미리보기",
  "Vista previa",
  "Prévia",
  "Aperçu",
  "Vorschau",
  "Anteprima",
  "Предпросмотр",
  "معاينة",
  "पूर्वावलोकन",
  "Pratinjau",
  "Xem trước",
  "ตัวอย่าง",
  "Önizleme",
  "Voorbeeld"
 ],
 "collection": [
  "コレクション",
  "Collection",
  "收藏",
  "收藏",
  "컬렉션",
  "Colección",
  "Coleção",
  "Collection",
  "Sammlung",
  "Collezione",
  "Коллекция",
  "المجموعة",
  "संग्रह",
  "Koleksi",
  "Bộ sưu tập",
  "คอลเลกชัน",
  "Koleksiyon",
  "Verzameling"
 ],
 "deck": [
  "デッキ",
  "Deck",
  "卡组",
  "牌組",
  "덱",
  "Mazo",
  "Deck",
  "Deck",
  "Deck",
  "Mazzo",
  "Колода",
  "المجموعة",
  "डेक",
  "Deck",
  "Bộ bài",
  "เด็ค",
  "Deste",
  "Deck"
 ],
 "deckEdit": [
  "デッキ編成",
  "Edit deck",
  "编辑卡组",
  "編輯牌組",
  "덱 편성",
  "Editar mazo",
  "Editar deck",
  "Modifier le deck",
  "Deck bearbeiten",
  "Modifica mazzo",
  "Редактировать колоду",
  "تعديل المجموعة",
  "डेक संपादित करें",
  "Edit deck",
  "Sửa bộ bài",
  "จัดเด็ค",
  "Deste düzenle",
  "Deck bewerken"
 ],
 "searchCard": [
  "カード名で検索",
  "Search by card name",
  "按卡名搜索",
  "按卡名搜尋",
  "카드 이름으로 검색",
  "Buscar por nombre",
  "Buscar por nome",
  "Rechercher par nom",
  "Nach Name suchen",
  "Cerca per nome",
  "Поиск по имени",
  "ابحث بالاسم",
  "नाम से खोजें",
  "Cari nama",
  "Tìm theo tên",
  "ค้นหาตามชื่อ",
  "İsme göre ara",
  "Zoek op naam"
 ],
 "loading": [
  "読み込み中…",
  "Loading…",
  "加载中…",
  "載入中…",
  "불러오는 중…",
  "Cargando…",
  "Carregando…",
  "Chargement…",
  "Lädt…",
  "Caricamento…",
  "Загрузка…",
  "جارٍ التحميل…",
  "लोड हो रहा है…",
  "Memuat…",
  "Đang tải…",
  "กำลังโหลด…",
  "Yükleniyor…",
  "Laden…"
 ],
 "buy": [
  "買う",
  "Buy",
  "购买",
  "購買",
  "구매",
  "Comprar",
  "Comprar",
  "Acheter",
  "Kaufen",
  "Compra",
  "Купить",
  "شراء",
  "खरीदें",
  "Beli",
  "Mua",
  "ซื้อ",
  "Satın al",
  "Kopen"
 ],
 "use": [
  "使う",
  "Use",
  "使用",
  "使用",
  "사용",
  "Usar",
  "Usar",
  "Utiliser",
  "Benutzen",
  "Usa",
  "Использовать",
  "استخدام",
  "उपयोग करें",
  "Gunakan",
  "Dùng",
  "ใช้",
  "Kullan",
  "Gebruiken"
 ],
 "cancel": [
  "やめる",
  "Cancel",
  "取消",
  "取消",
  "취소",
  "Cancelar",
  "Cancelar",
  "Annuler",
  "Abbrechen",
  "Annulla",
  "Отмена",
  "إلغاء",
  "रद्द करें",
  "Batal",
  "Hủy",
  "ยกเลิก",
  "Vazgeç",
  "Annuleren"
 ],
 "gotIt": [
  "わかった！",
  "Got it!",
  "明白了！",
  "明白了！",
  "알겠어!",
  "¡Entendido!",
  "Entendi!",
  "Compris !",
  "Verstanden!",
  "Capito!",
  "Понятно!",
  "فهمت!",
  "समझ गया!",
  "Paham!",
  "Hiểu rồi!",
  "เข้าใจแล้ว!",
  "Anladım!",
  "Begrepen!"
 ],
 "next": [
  "次へ",
  "Next",
  "下一步",
  "下一步",
  "다음",
  "Siguiente",
  "Próximo",
  "Suivant",
  "Weiter",
  "Avanti",
  "Далее",
  "التالي",
  "आगे",
  "Berikutnya",
  "Tiếp",
  "ถัดไป",
  "İleri",
  "Volgende"
 ],
 "back": [
  "戻る",
  "Back",
  "返回",
  "返回",
  "돌아가기",
  "Volver",
  "Voltar",
  "Retour",
  "Zurück",
  "Indietro",
  "Назад",
  "رجوع",
  "वापस",
  "Kembali",
  "Quay lại",
  "กลับ",
  "Geri",
  "Terug"
 ],
 "confirm": [
  "確認",
  "Confirm",
  "确认",
  "確認",
  "확인",
  "Confirmar",
  "Confirmar",
  "Confirmer",
  "Bestätigen",
  "Conferma",
  "Подтвердить",
  "تأكيد",
  "पुष्टि करें",
  "Konfirmasi",
  "Xác nhận",
  "ยืนยัน",
  "Onayla",
  "Bevestigen"
 ],
 "againGacha": [
  "もう一度ガチャ",
  "Gacha again",
  "再扭一次",
  "再扭一次",
  "다시 가챠",
  "Otra vez",
  "De novo",
  "Encore",
  "Nochmal",
  "Ancora",
  "Ещё раз",
  "مرة أخرى",
  "फिर से",
  "Lagi",
  "Lần nữa",
  "อีกครั้ง",
  "Tekrar",
  "Nogmaals"
 ],
 "alone": [
  "ひとりで",
  "Solo",
  "单人",
  "單人",
  "혼자서",
  "Solo",
  "Sozinho",
  "Solo",
  "Alleine",
  "Da solo",
  "Один",
  "لوحدك",
  "अकेले",
  "Solo",
  "Một mình",
  "คนเดียว",
  "Yalnız",
  "Alleen"
 ],
 "withSomeone": [
  "だれかと",
  "With someone",
  "和别人",
  "和別人",
  "누군가와",
  "Con alguien",
  "Com alguém",
  "Avec quelqu'un",
  "Mit jemandem",
  "Con qualcuno",
  "С кем-то",
  "مع شخص ما",
  "किसी के साथ",
  "Bersama seseorang",
  "Với người khác",
  "กับคนอื่น",
  "Birisiyle",
  "Met iemand"
 ],
 "cpuBattle": [
  "CPU対戦",
  "CPU battle",
  "CPU对战",
  "CPU對戰",
  "CPU 대전",
  "Batalla CPU",
  "Batalha CPU",
  "Combat CPU",
  "CPU-Kampf",
  "Battaglia CPU",
  "Бой с CPU",
  "معركة CPU",
  "CPU युद्ध",
  "Pertarungan CPU",
  "Đấu CPU",
  "สู้กับ CPU",
  "CPU savaşı",
  "CPU-gevecht"
 ],
 "practice": [
  "プラクティス",
  "Practice",
  "练习",
  "練習",
  "연습",
  "Práctica",
  "Treino",
  "Entraînement",
  "Übung",
  "Allenamento",
  "Тренировка",
  "تدريب",
  "अभ्यास",
  "Latihan",
  "Luyện tập",
  "ฝึกซ้อม",
  "Pratik",
  "Oefenen"
 ],
 "rankMatch": [
  "ランクマッチ",
  "Ranked match",
  "排位赛",
  "排位賽",
  "랭크 매치",
  "Partida clasificatoria",
  "Partida ranqueada",
  "Match classé",
  "Rangmatch",
  "Partita classificata",
  "Рейтинговый бой",
  "مباراة تصنيف",
  "रैंक मैच",
  "Pertandingan peringkat",
  "Đấu xếp hạng",
  "แมตช์จัดอันดับ",
  "Sıralama maçı",
  "Rangwedstrijd"
 ],
 "freeMatch": [
  "フリーマッチ",
  "Free match",
  "自由对战",
  "自由對戰",
  "프리 매치",
  "Partida libre",
  "Partida livre",
  "Match libre",
  "Freies Match",
  "Partita libera",
  "Свободный бой",
  "مباراة حرة",
  "फ्री मैच",
  "Pertandingan bebas",
  "Đấu tự do",
  "แมตช์อิสระ",
  "Serbest maç",
  "Vrije wedstrijd"
 ],
 "customMatch": [
  "カスタムマッチ",
  "Custom match",
  "自定义对战",
  "自訂對戰",
  "커스텀 매치",
  "Partida personalizada",
  "Partida personalizada",
  "Match personnalisé",
  "Benutzerdefiniertes Match",
  "Partita personalizzata",
  "Пользовательский бой",
  "مباراة مخصصة",
  "कस्टम मैच",
  "Pertandingan kustom",
  "Đấu tùy chỉnh",
  "แมตช์กำหนดเอง",
  "Özel maç",
  "Aangepaste wedstrijd"
 ],
 "roomMatch": [
  "ルームマッチ",
  "Room match",
  "房间对战",
  "房間對戰",
  "룸 매치",
  "Partida en sala",
  "Partida em sala",
  "Match en salon",
  "Raum-Match",
  "Partita in stanza",
  "Бой в комнате",
  "مباراة غرفة",
  "रूम मैच",
  "Pertandingan ruangan",
  "Đấu phòng",
  "แมตช์ห้อง",
  "Oda maçı",
  "Kamerwedstrijd"
 ],
 "roomCode": [
  "ルームコード",
  "Room code",
  "房间代码",
  "房間代碼",
  "룸 코드",
  "Código de sala",
  "Código da sala",
  "Code du salon",
  "Raumcode",
  "Codice stanza",
  "Код комнаты",
  "رمز الغرفة",
  "रूम कोड",
  "Kode ruangan",
  "Mã phòng",
  "รหัสห้อง",
  "Oda kodu",
  "Kamercode"
 ],
 "chooseDeck": [
  "デッキを選ぶ",
  "Choose a deck",
  "选择卡组",
  "選擇牌組",
  "덱 선택",
  "Elegir mazo",
  "Escolher deck",
  "Choisir un deck",
  "Deck wählen",
  "Scegli mazzo",
  "Выбрать колоду",
  "اختر مجموعة",
  "डेक चुनें",
  "Pilih deck",
  "Chọn bộ bài",
  "เลือกเด็ค",
  "Deste seç",
  "Deck kiezen"
 ],
 "startBattle": [
  "バトル開始",
  "Start battle",
  "开始对战",
  "開始對戰",
  "배틀 시작",
  "Empezar batalla",
  "Iniciar batalha",
  "Commencer le combat",
  "Kampf starten",
  "Inizia battaglia",
  "Начать бой",
  "ابدأ المعركة",
  "युद्ध शुरू करें",
  "Mulai pertarungan",
  "Bắt đầu đấu",
  "เริ่มต่อสู้",
  "Savaşı başlat",
  "Gevecht starten"
 ],
 "win": [
  "勝利",
  "Victory",
  "胜利",
  "勝利",
  "승리",
  "Victoria",
  "Vitória",
  "Victoire",
  "Sieg",
  "Vittoria",
  "Победа",
  "نصر",
  "जीत",
  "Menang",
  "Thắng",
  "ชนะ",
  "Zafer",
  "Overwinning"
 ],
 "lose": [
  "敗北",
  "Defeat",
  "失败",
  "失敗",
  "패배",
  "Derrota",
  "Derrota",
  "Défaite",
  "Niederlage",
  "Sconfitta",
  "Поражение",
  "هزيمة",
  "हार",
  "Kalah",
  "Thua",
  "แพ้",
  "Yenilgi",
  "Nederlaag"
 ],
 "ability": [
  "アビリティ",
  "Ability",
  "能力",
  "能力",
  "어빌리티",
  "Habilidad",
  "Habilidade",
  "Capacité",
  "Fähigkeit",
  "Abilità",
  "Способность",
  "القدرة",
  "क्षमता",
  "Kemampuan",
  "Kỹ năng",
  "ความสามารถ",
  "Yetenek",
  "Vaardigheid"
 ],
 "effect": [
  "効果",
  "Effect",
  "效果",
  "效果",
  "효과",
  "Efecto",
  "Efeito",
  "Effet",
  "Wirkung",
  "Effetto",
  "Эффект",
  "التأثير",
  "प्रभाव",
  "Efek",
  "Hiệu ứng",
  "เอฟเฟกต์",
  "Etki",
  "Effect"
 ],
 "attackStat": [
  "こうげき",
  "Attack",
  "攻击",
  "攻擊",
  "공격",
  "Ataque",
  "Ataque",
  "Attaque",
  "Angriff",
  "Attacco",
  "Атака",
  "الهجوم",
  "हमला",
  "Serangan",
  "Tấn công",
  "โจมตี",
  "Saldırı",
  "Aanval"
 ],
 "defenseStat": [
  "ぼうぎょ",
  "Defense",
  "防御",
  "防禦",
  "방어",
  "Defensa",
  "Defesa",
  "Défense",
  "Verteidigung",
  "Difesa",
  "Защита",
  "الدفاع",
  "रक्षा",
  "Pertahanan",
  "Phòng thủ",
  "ป้องกัน",
  "Savunma",
  "Verdediging"
 ],
 "speedStat": [
  "すばやさ",
  "Speed",
  "速度",
  "速度",
  "속도",
  "Velocidad",
  "Velocidade",
  "Vitesse",
  "Geschwindigkeit",
  "Velocità",
  "Скорость",
  "السرعة",
  "गति",
  "Kecepatan",
  "Tốc độ",
  "ความเร็ว",
  "Hız",
  "Snelheid"
 ],
 "status": [
  "ステータス",
  "Stats",
  "状态",
  "狀態",
  "스테이터스",
  "Estadísticas",
  "Status",
  "Statistiques",
  "Werte",
  "Statistiche",
  "Характеристики",
  "الحالة",
  "स्थिति",
  "Statistik",
  "Chỉ số",
  "สถานะ",
  "İstatistikler",
  "Statistieken"
 ],
 "epithet": [
  "二つ名",
  "Title",
  "称号",
  "稱號",
  "이명",
  "Título",
  "Título",
  "Titre",
  "Titel",
  "Titolo",
  "Титул",
  "اللقب",
  "उपाधि",
  "Gelar",
  "Danh hiệu",
  "ฉายา",
  "Unvan",
  "Titel"
 ],
 "skill": [
  "わざ",
  "Move",
  "招式",
  "招式",
  "기술",
  "Movimiento",
  "Golpe",
  "Attaque",
  "Attacke",
  "Mossa",
  "Приём",
  "الحركة",
  "चाल",
  "Jurus",
  "Chiêu thức",
  "ท่า",
  "Hamle",
  "Zet"
 ],
 "favorite": [
  "お気に入り",
  "Favorite",
  "收藏",
  "收藏",
  "즐겨찾기",
  "Favorito",
  "Favorito",
  "Favori",
  "Favorit",
  "Preferito",
  "Избранное",
  "المفضلة",
  "पसंदीदा",
  "Favorit",
  "Yêu thích",
  "รายการโปรด",
  "Favori",
  "Favoriet"
 ],
 "sort": [
  "並び替え",
  "Sort",
  "排序",
  "排序",
  "정렬",
  "Ordenar",
  "Ordenar",
  "Trier",
  "Sortieren",
  "Ordina",
  "Сортировка",
  "ترتيب",
  "क्रमबद्ध करें",
  "Urutkan",
  "Sắp xếp",
  "เรียงลำดับ",
  "Sırala",
  "Sorteren"
 ],
 "filter": [
  "絞り込み",
  "Filter",
  "筛选",
  "篩選",
  "필터",
  "Filtrar",
  "Filtrar",
  "Filtrer",
  "Filtern",
  "Filtra",
  "Фильтр",
  "تصفية",
  "फ़िल्टर",
  "Filter",
  "Lọc",
  "กรอง",
  "Filtrele",
  "Filteren"
 ],
 "daily": [
  "デイリー",
  "Daily",
  "每日",
  "每日",
  "데일리",
  "Diarias",
  "Diárias",
  "Quotidiennes",
  "Täglich",
  "Giornaliere",
  "Ежедневные",
  "يومي",
  "दैनिक",
  "Harian",
  "Hằng ngày",
  "รายวัน",
  "Günlük",
  "Dagelijks"
 ],
 "mainMission": [
  "メイン",
  "Main",
  "主线",
  "主線",
  "메인",
  "Principales",
  "Principais",
  "Principales",
  "Haupt",
  "Principali",
  "Основные",
  "رئيسي",
  "मुख्य",
  "Utama",
  "Chính",
  "หลัก",
  "Ana",
  "Hoofd"
 ],
 "claim": [
  "受け取る",
  "Claim",
  "领取",
  "領取",
  "받기",
  "Recibir",
  "Receber",
  "Recevoir",
  "Abholen",
  "Ricevi",
  "Получить",
  "استلام",
  "प्राप्त करें",
  "Ambil",
  "Nhận",
  "รับ",
  "Al",
  "Ophalen"
 ],
 "claimAll": [
  "まとめて受け取る",
  "Claim all",
  "全部领取",
  "全部領取",
  "모두 받기",
  "Recibir todo",
  "Receber tudo",
  "Tout recevoir",
  "Alles abholen",
  "Ricevi tutto",
  "Получить всё",
  "استلام الكل",
  "सब प्राप्त करें",
  "Ambil semua",
  "Nhận tất cả",
  "รับทั้งหมด",
  "Hepsini al",
  "Alles ophalen"
 ],
 "friendSearch": [
  "フレンドを探す",
  "Find friends",
  "查找好友",
  "尋找好友",
  "친구 찾기",
  "Buscar amigos",
  "Procurar amigos",
  "Trouver des amis",
  "Freunde finden",
  "Trova amici",
  "Найти друзей",
  "البحث عن أصدقاء",
  "दोस्त खोजें",
  "Cari teman",
  "Tìm bạn",
  "ค้นหาเพื่อน",
  "Arkadaş bul",
  "Vrienden zoeken"
 ],
 "friendRequests": [
  "届いた申請",
  "Requests received",
  "收到的申请",
  "收到的申請",
  "받은 신청",
  "Solicitudes recibidas",
  "Solicitações recebidas",
  "Demandes reçues",
  "Erhaltene Anfragen",
  "Richieste ricevute",
  "Полученные заявки",
  "الطلبات الواردة",
  "मिले अनुरोध",
  "Permintaan masuk",
  "Yêu cầu đã nhận",
  "คำขอที่ได้รับ",
  "Gelen istekler",
  "Ontvangen verzoeken"
 ],
 "friendList": [
  "フレンド一覧",
  "Friend list",
  "好友列表",
  "好友列表",
  "친구 목록",
  "Lista de amigos",
  "Lista de amigos",
  "Liste d'amis",
  "Freundesliste",
  "Lista amici",
  "Список друзей",
  "قائمة الأصدقاء",
  "दोस्त सूची",
  "Daftar teman",
  "Danh sách bạn",
  "รายชื่อเพื่อน",
  "Arkadaş listesi",
  "Vriendenlijst"
 ],
 "myId": [
  "自分のID",
  "My ID",
  "我的ID",
  "我的ID",
  "내 ID",
  "Mi ID",
  "Meu ID",
  "Mon ID",
  "Meine ID",
  "Il mio ID",
  "Мой ID",
  "المعرف الخاص بي",
  "मेरी ID",
  "ID saya",
  "ID của tôi",
  "ไอดีของฉัน",
  "ID'm",
  "Mijn ID"
 ],
 "approve": [
  "承認",
  "Approve",
  "同意",
  "同意",
  "승인",
  "Aprobar",
  "Aprovar",
  "Approuver",
  "Genehmigen",
  "Approva",
  "Одобрить",
  "موافقة",
  "स्वीकृत करें",
  "Setujui",
  "Chấp nhận",
  "อนุมัติ",
  "Onayla",
  "Goedkeuren"
 ],
 "reject": [
  "拒否",
  "Reject",
  "拒绝",
  "拒絕",
  "거절",
  "Rechazar",
  "Recusar",
  "Refuser",
  "Ablehnen",
  "Rifiuta",
  "Отклонить",
  "رفض",
  "अस्वीकार करें",
  "Tolak",
  "Từ chối",
  "ปฏิเสธ",
  "Reddet",
  "Afwijzen"
 ],
 "gift": [
  "ギフト",
  "Gift",
  "礼物",
  "禮物",
  "선물",
  "Regalo",
  "Presente",
  "Cadeau",
  "Geschenk",
  "Regalo",
  "Подарок",
  "هدية",
  "उपहार",
  "Hadiah",
  "Quà tặng",
  "ของขวัญ",
  "Hediye",
  "Cadeau"
 ],
 "send": [
  "送る",
  "Send",
  "发送",
  "傳送",
  "보내기",
  "Enviar",
  "Enviar",
  "Envoyer",
  "Senden",
  "Invia",
  "Отправить",
  "إرسال",
  "भेजें",
  "Kirim",
  "Gửi",
  "ส่ง",
  "Gönder",
  "Versturen"
 ],
 "search": [
  "検索",
  "Search",
  "搜索",
  "搜尋",
  "검색",
  "Buscar",
  "Buscar",
  "Rechercher",
  "Suchen",
  "Cerca",
  "Поиск",
  "بحث",
  "खोजें",
  "Cari",
  "Tìm",
  "ค้นหา",
  "Ara",
  "Zoeken"
 ],
 "reload": [
  "再読み込み",
  "Reload",
  "重新加载",
  "重新載入",
  "새로고침",
  "Recargar",
  "Recarregar",
  "Recharger",
  "Neu laden",
  "Ricarica",
  "Перезагрузить",
  "إعادة التحميل",
  "फिर लोड करें",
  "Muat ulang",
  "Tải lại",
  "โหลดใหม่",
  "Yeniden yükle",
  "Opnieuw laden"
 ],
 "enterPassword": [
  "あいことばを入力",
  "Enter the password",
  "输入口令",
  "輸入口令",
  "암호를 입력",
  "Escribe la clave",
  "Digite a senha",
  "Entre le mot de passe",
  "Passwort eingeben",
  "Inserisci la password",
  "Введите пароль",
  "أدخل كلمة السر",
  "पासवर्ड लिखें",
  "Masukkan kata sandi",
  "Nhập mật khẩu",
  "ใส่รหัสผ่าน",
  "Parolayı yaz",
  "Voer wachtwoord in"
 ],
 "tutorial": [
  "チュートリアル",
  "Tutorial",
  "教程",
  "教學",
  "튜토리얼",
  "Tutorial",
  "Tutorial",
  "Tutoriel",
  "Tutorial",
  "Tutorial",
  "Обучение",
  "البرنامج التعليمي",
  "ट्यूटोरियल",
  "Tutorial",
  "Hướng dẫn",
  "บทช่วยสอน",
  "Öğretici",
  "Tutorial"
 ],
 "skip": [
  "スキップ",
  "Skip",
  "跳过",
  "跳過",
  "건너뛰기",
  "Omitir",
  "Pular",
  "Passer",
  "Überspringen",
  "Salta",
  "Пропустить",
  "تخطي",
  "छोड़ें",
  "Lewati",
  "Bỏ qua",
  "ข้าม",
  "Atla",
  "Overslaan"
 ],
 "shareText": [
  "名前を込めて引く魔法のカードガチャ「ネームドットアリーナ」で遊ぼう！",
  "Play Name Dot Arena, the magic card gacha where names become cards!",
  "来玩把名字变成卡牌的魔法扭蛋《ネームドットアリーナ》！",
  "來玩把名字變成卡牌的魔法扭蛋《ネームドットアリーナ》！",
  "이름이 카드가 되는 마법 가챠 네임닷아레나에서 놀자!",
  "¡Juega a Name Dot Arena, el gacha mágico donde los nombres se vuelven cartas!",
  "Jogue Name Dot Arena, o gacha mágico onde nomes viram cartas!",
  "Joue à Name Dot Arena, le gacha magique où les noms deviennent des cartes !",
  "Spiel Name Dot Arena, das magische Gacha, bei dem Namen zu Karten werden!",
  "Gioca a Name Dot Arena, il gacha magico dove i nomi diventano carte!",
  "Играй в Name Dot Arena — магическую гачу, где имена становятся картами!",
  "العب Name Dot Arena، لعبة الغاتشا السحرية حيث تتحول الأسماء إلى بطاقات!",
  "Name Dot Arena खेलें, जादुई गाचा जहाँ नाम कार्ड बन जाते हैं!",
  "Main Name Dot Arena, gacha ajaib tempat nama menjadi kartu!",
  "Chơi Name Dot Arena, gacha ma thuật nơi tên biến thành thẻ!",
  "เล่น Name Dot Arena กาชาเวทมนตร์ที่ชื่อกลายเป็นการ์ด!",
  "İsimlerin karta dönüştüğü büyülü gacha Name Dot Arena oyna!",
  "Speel Name Dot Arena, de magische gacha waar namen kaarten worden!"
 ],
 "lrLine1": [
  "ワオ！LRカードを手に入れたんだね！",
  "Wow! You got an LR card!",
  "哇！你抽到LR卡了！",
  "哇！你抽到LR卡了！",
  "와! LR 카드를 얻었네!",
  "¡Guau! ¡Conseguiste una carta LR!",
  "Uau! Você pegou uma carta LR!",
  "Wow ! Tu as obtenu une carte LR !",
  "Wow! Du hast eine LR-Karte bekommen!",
  "Wow! Hai ottenuto una carta LR!",
  "Вау! Ты получил LR-карту!",
  "واو! حصلت على بطاقة LR!",
  "वाह! तुम्हें LR कार्ड मिला!",
  "Wow! Kamu dapat kartu LR!",
  "Wow! Bạn nhận được thẻ LR!",
  "ว้าว! ได้การ์ด LR แล้ว!",
  "Vay! LR kartı aldın!",
  "Wow! Je hebt een LR-kaart!"
 ],
 "lrLine2": [
  "ただLRカードは強い分、1枚だけで出陣するから注意が必要だよん",
  "But LR cards are so strong they fight alone, so be careful!",
  "不过LR卡很强，只能单独出战，要注意哦。",
  "不過LR卡很強，只能單獨出戰，要注意哦。",
  "다만 LR 카드는 강한 만큼 혼자 출전하니 조심해!",
  "Pero las cartas LR son tan fuertes que luchan solas, ¡ten cuidado!",
  "Mas cartas LR são tão fortes que lutam sozinhas, cuidado!",
  "Mais les cartes LR sont si fortes qu'elles combattent seules, attention !",
  "Aber LR-Karten sind so stark, dass sie allein kämpfen. Vorsicht!",
  "Ma le carte LR sono così forti che combattono da sole, attenzione!",
  "Но LR-карты настолько сильны, что сражаются в одиночку. Осторожно!",
  "لكن بطاقات LR قوية جدًا فتقاتل وحدها، انتبه!",
  "लेकिन LR कार्ड इतने मजबूत हैं कि अकेले लड़ते हैं, ध्यान रखना!",
  "Tapi kartu LR sangat kuat sampai bertarung sendiri, hati-hati!",
  "Nhưng thẻ LR rất mạnh nên chiến đấu một mình, cẩn thận nhé!",
  "แต่การ์ด LR แข็งแกร่งมากจนสู้คนเดียว ระวังนะ!",
  "Ama LR kartları o kadar güçlü ki tek başına savaşır, dikkat et!",
  "Maar LR-kaarten zijn zo sterk dat ze alleen vechten, pas op!"
 ],
 "tapNext": [
  "タップで進む",
  "Tap to continue",
  "点按继续",
  "點按繼續",
  "탭해서 계속",
  "Toca para seguir",
  "Toque para continuar",
  "Touche pour continuer",
  "Tippen zum Weitergehen",
  "Tocca per continuare",
  "Нажмите, чтобы продолжить",
  "اضغط للمتابعة",
  "जारी रखने के लिए टैप करें",
  "Ketuk untuk lanjut",
  "Chạm để tiếp tục",
  "แตะเพื่อไปต่อ",
  "Devam etmek için dokun",
  "Tik om door te gaan"
 ],
 "gotCardShare": [
  "のカードを手に入れた！",
  " card obtained!",
  " 的卡牌入手了！",
  " 的卡牌入手了！",
  " 카드를 얻었다!",
  " ¡Carta conseguida!",
  " Carta obtida!",
  " Carte obtenue !",
  " Karte erhalten!",
  " Carta ottenuta!",
  " Карта получена!",
  " تم الحصول على البطاقة!",
  " कार्ड मिला!",
  " Kartu didapat!",
  " Đã nhận thẻ!",
  " ได้การ์ดแล้ว!",
  " kartı alındı!",
  " kaart verkregen!"
 ],
 "codeGachaGet": [
  "コードガチャでゲット",
  "Get it with code gacha",
  "用代码扭蛋获得",
  "用代碼扭蛋獲得",
  "코드 가챠로 획득",
  "Consíguela con el gacha de código",
  "Pegue no gacha de código",
  "Obtiens-la avec le gacha de code",
  "Hol sie dir mit dem Code-Gacha",
  "Ottienila con il gacha codice",
  "Получи через код-гачу",
  "احصل عليها بغاتشا الرمز",
  "कोड गाचा से पाएँ",
  "Dapatkan lewat gacha kode",
  "Nhận bằng gacha mã",
  "รับด้วยกาชารหัส",
  "Kod gachası ile al",
  "Haal hem met code-gacha"
 ]
};
const PHRASES: Record<string, string[]> = {
 "名前を入れてね": [
  "Enter a name",
  "输入名字",
  "輸入名字",
  "이름을 넣어줘"
 ],
 "名前を入力してください": [
  "Please enter a name",
  "请输入名字",
  "請輸入名字",
  "이름을 입력해줘"
 ],
 "魔法のカードガチャ": [
  "Magic card gacha",
  "魔法卡牌扭蛋",
  "魔法卡牌扭蛋",
  "마법 카드 가챠"
 ],
 "モンスターガチャ（上の段）": [
  "Monster gacha (top slot)",
  "怪兽扭蛋（上层）",
  "怪獸扭蛋（上層）",
  "몬스터 가챠 (위 칸)"
 ],
 "アイテムガチャ（下の段）": [
  "Item gacha (bottom slot)",
  "道具扭蛋（下层）",
  "道具扭蛋（下層）",
  "아이템 가챠 (아래 칸)"
 ],
 "ガチャチケット": [
  "Gacha tickets",
  "扭蛋券",
  "扭蛋券",
  "가챠 티켓"
 ],
 "チケット": [
  "Tickets",
  "券",
  "券",
  "티켓"
 ],
 "ガチャ中…": [
  "Gacha in progress…",
  "扭蛋中…",
  "扭蛋中…",
  "가챠 중…"
 ],
 "イラスト生成中…": [
  "Generating art…",
  "生成插图中…",
  "生成插圖中…",
  "일러스트 생성 중…"
 ],
 "イラスト生成中": [
  "Generating art",
  "生成插图",
  "生成插圖",
  "일러스트 생성 중"
 ],
 "ガチャに失敗しました。もう一度試してください。": [
  "Gacha failed. Please try again.",
  "扭蛋失败，请重试。",
  "扭蛋失敗，請重試。",
  "가챠에 실패했어. 다시 시도해줘."
 ],
 "ガチャチケットが足りないよ。毎日ログインで100枚もらえるよ": [
  "Not enough tickets. Daily login gives 100.",
  "扭蛋券不足。每日登录可得100张。",
  "扭蛋券不足。每日登入可得100張。",
  "가챠 티켓이 부족해. 매일 로그인하면 100장 받아."
 ],
 "100枚ゲット！": [
  "Got 100 tickets!",
  "获得100张！",
  "獲得100張！",
  "100장 획득!"
 ],
 "毎日ログインでもらえる！": [
  "Get them from daily login!",
  "每日登录可获得！",
  "每日登入可獲得！",
  "매일 로그인하면 받을 수 있어!"
 ],
 "同じ名前が2つあるね。ほしい方を選んで。": [
  "Two cards share that name. Pick the one you want.",
  "有两个同名卡牌，选你想要的。",
  "有兩個同名卡牌，選你想要的。",
  "같은 이름이 2개 있어. 원하는 걸 골라줘."
 ],
 "ダイヤルを時計回りにぐるっと回して。": [
  "Spin the dial clockwise.",
  "顺时针转动转盘。",
  "順時針轉動轉盤。",
  "다이얼을 시계 방향으로 돌려줘."
 ],
 "ダイヤルを円を描いて時計回りに回す": [
  "Spin the dial clockwise in a circle",
  "画圈顺时针转动转盘",
  "畫圈順時針轉動轉盤",
  "다이얼을 원을 그리며 시계 방향으로 돌리기"
 ],
 "中止してチケットを取り出す": [
  "Stop and take the ticket out",
  "停止并取出券",
  "停止並取出券",
  "중지하고 티켓 꺼내기"
 ],
 "取り出す": [
  "Take out",
  "取出",
  "取出",
  "꺼내기"
 ],
 "もう一度ガチャする": [
  "Gacha again",
  "再扭一次",
  "再扭一次",
  "다시 가챠하기"
 ],
 "カードを入手した！": [
  "Card obtained!",
  "获得卡牌！",
  "獲得卡牌！",
  "카드 획득!"
 ],
 "その名前のカードはもう持っている": [
  "You already own that card",
  "你已经有这张卡了",
  "你已經有這張卡了",
  "그 이름의 카드는 이미 가지고 있어"
 ],
 "そのカードはもう持っているので入手できない": [
  "You already own it, so you cannot obtain it again",
  "你已经拥有，无法再次获得",
  "你已經擁有，無法再次獲得",
  "이미 가지고 있어서 얻을 수 없어"
 ],
 "入手に失敗しました。もう一度試してください。": [
  "Failed to obtain. Please try again.",
  "获得失败，请重试。",
  "獲得失敗，請重試。",
  "획득에 실패했어. 다시 시도해줘."
 ],
 "イラスト生成が完了しなかった。カードはまだ出ていないよ。もう一度生成してね。": [
  "Art generation did not finish. The card is not out yet. Please generate again.",
  "插图生成未完成，卡牌还没出现，请重新生成。",
  "插圖生成未完成，卡牌還沒出現，請重新生成。",
  "일러스트 생성이 끝나지 않았어. 카드는 아직 안 나왔으니 다시 생성해줘."
 ],
 "カメラでQRコードを読み取る": [
  "Scan QR code with camera",
  "用相机扫描二维码",
  "用相機掃描QR碼",
  "카메라로 QR 코드 읽기"
 ],
 "画像から読み取る": [
  "Read from image",
  "从图片读取",
  "從圖片讀取",
  "이미지에서 읽기"
 ],
 "読み取りをやめる": [
  "Stop scanning",
  "停止扫描",
  "停止掃描",
  "읽기 중지"
 ],
 "もう一度読み取る": [
  "Scan again",
  "再次扫描",
  "再次掃描",
  "다시 읽기"
 ],
 "コードでガチャする": [
  "Gacha with code",
  "用代码扭蛋",
  "用代碼扭蛋",
  "코드로 가챠하기"
 ],
 "NC1.から始まるコードを貼り付け": [
  "Paste a code starting with NC1.",
  "粘贴以NC1.开头的代码",
  "貼上以NC1.開頭的代碼",
  "NC1.로 시작하는 코드 붙여넣기"
 ],
 "コードが読み取れなかった": [
  "Could not read the code",
  "无法读取代码",
  "無法讀取代碼",
  "코드를 읽을 수 없었어"
 ],
 "カメラを使えなかった。コードの貼り付けか画像で読み取ってください。": [
  "Camera unavailable. Paste a code or use an image.",
  "无法使用相机，请粘贴代码或用图片读取。",
  "無法使用相機，請貼上代碼或用圖片讀取。",
  "카메라를 쓸 수 없었어. 코드 붙여넣기나 이미지로 읽어줘."
 ],
 "画像からQRコードが見つからなかった": [
  "No QR code found in the image",
  "图片中找不到二维码",
  "圖片中找不到QR碼",
  "이미지에서 QR 코드를 찾을 수 없었어"
 ],
 "画像を読み込めなかった": [
  "Could not load the image",
  "无法读取图片",
  "無法讀取圖片",
  "이미지를 읽을 수 없었어"
 ],
 "QRコード読み取りカメラ": [
  "QR code camera",
  "二维码扫描相机",
  "QR碼掃描相機",
  "QR 코드 읽기 카메라"
 ],
 "QRコードの画像を選ぶ": [
  "Choose a QR code image",
  "选择二维码图片",
  "選擇QR碼圖片",
  "QR 코드 이미지 선택"
 ],
 "入手中…": [
  "Obtaining…",
  "获得中…",
  "獲得中…",
  "획득 중…"
 ],
 "コピーした！": [
  "Copied!",
  "已复制！",
  "已複製！",
  "복사했어!"
 ],
 "シェア": [
  "Share",
  "分享",
  "分享",
  "공유"
 ],
 "カード詳細": [
  "Card details",
  "卡牌详情",
  "卡牌詳情",
  "카드 상세"
 ],
 "コレクションはまだ空っぽ": [
  "Your collection is empty",
  "收藏还是空的",
  "收藏還是空的",
  "컬렉션이 아직 비어 있어"
 ],
 "ガチャ画面へ行く": [
  "Go to gacha",
  "去扭蛋",
  "去扭蛋",
  "가챠 화면으로"
 ],
 "ガチャしに行く": [
  "Go gacha",
  "去扭蛋",
  "去扭蛋",
  "가챠하러 가기"
 ],
 "条件に合うカードがない": [
  "No cards match",
  "没有符合条件的卡牌",
  "沒有符合條件的卡牌",
  "조건에 맞는 카드가 없어"
 ],
 "カード検索": [
  "Card search",
  "卡牌搜索",
  "卡牌搜尋",
  "카드 검색"
 ],
 "名前・技で検索": [
  "Search by name or move",
  "按名字或招式搜索",
  "按名字或招式搜尋",
  "이름·기술로 검색"
 ],
 "カードを検索": [
  "Search cards",
  "搜索卡牌",
  "搜尋卡牌",
  "카드 검색"
 ],
 "絞り込み中": [
  "Filtering",
  "筛选中",
  "篩選中",
  "필터 중"
 ],
 "降順 ↓": [
  "Descending ↓",
  "降序 ↓",
  "降序 ↓",
  "내림차순 ↓"
 ],
 "昇順 ↑": [
  "Ascending ↑",
  "升序 ↑",
  "升序 ↑",
  "오름차순 ↑"
 ],
 "属性（メイン・サブ）": [
  "Element (main / sub)",
  "属性（主/副）",
  "屬性（主/副）",
  "속성 (메인·서브)"
 ],
 "種類": [
  "Type",
  "种类",
  "種類",
  "종류"
 ],
 "特徴": [
  "Traits",
  "特征",
  "特徵",
  "특징"
 ],
 "レアリティ": [
  "Rarity",
  "稀有度",
  "稀有度",
  "레어도"
 ],
 "回復・蘇生持ち": [
  "Has heal / revive",
  "带回复/复活",
  "帶回復/復活",
  "회복·부활 보유"
 ],
 "全体技持ち": [
  "Has an all-target move",
  "带全体招式",
  "帶全體招式",
  "전체 기술 보유"
 ],
 "アビリティあり": [
  "Has ability",
  "有能力",
  "有能力",
  "어빌리티 있음"
 ],
 "HP順": [
  "By HP",
  "按HP",
  "按HP",
  "HP순"
 ],
 "入手順": [
  "By obtained",
  "按获得顺序",
  "按獲得順序",
  "획득순"
 ],
 "名前": [
  "Name",
  "名字",
  "名字",
  "이름"
 ],
 "技威力合計": [
  "Total move power",
  "招式威力合计",
  "招式威力合計",
  "기술 위력 합계"
 ],
 "勝利数": [
  "Wins",
  "胜场",
  "勝場",
  "승리 수"
 ],
 "★ お気に入り": [
  "★ Favorites",
  "★ 收藏",
  "★ 收藏",
  "★ 즐겨찾기"
 ],
 "並び替えと表示": [
  "Sort and display",
  "排序与显示",
  "排序與顯示",
  "정렬과 표시"
 ],
 "新着順": [
  "Newest",
  "最新",
  "最新",
  "최신순"
 ],
 "レア順": [
  "By rarity",
  "按稀有度",
  "按稀有度",
  "레어순"
 ],
 "名前順": [
  "By name",
  "按名字",
  "按名字",
  "이름순"
 ],
 "カードの表示サイズ": [
  "Card display size",
  "卡牌显示大小",
  "卡牌顯示大小",
  "카드 표시 크기"
 ],
 "大きく": [
  "Large",
  "大",
  "大",
  "크게"
 ],
 "ふつう": [
  "Normal",
  "普通",
  "普通",
  "보통"
 ],
 "たくさん": [
  "Many",
  "很多",
  "很多",
  "많이"
 ],
 "アルバムの分類": [
  "Album category",
  "相册分类",
  "相簿分類",
  "앨범 분류"
 ],
 "お気に入りはまだない。カード詳細の★で付けられる": [
  "No favorites yet. Add them with ★ in card details.",
  "还没有收藏，可在卡牌详情用★添加。",
  "還沒有收藏，可在卡牌詳情用★添加。",
  "즐겨찾기가 아직 없어. 카드 상세의 ★로 추가할 수 있어."
 ],
 "この分類はまだ空っぽ。上のタブで切り替えてみよう": [
  "This category is empty. Try the tabs above.",
  "这个分类是空的，试试上面的标签。",
  "這個分類是空的，試試上面的標籤。",
  "이 분류는 아직 비어 있어. 위 탭으로 바꿔봐."
 ],
 "前のページ": [
  "Previous page",
  "上一页",
  "上一頁",
  "이전 페이지"
 ],
 "次のページ": [
  "Next page",
  "下一页",
  "下一頁",
  "다음 페이지"
 ],
 "ページを選ぶ": [
  "Choose page",
  "选择页码",
  "選擇頁碼",
  "페이지 선택"
 ],
 "閉じる ▴": [
  "Close ▴",
  "关闭 ▴",
  "關閉 ▴",
  "닫기 ▴"
 ],
 "開く ▾": [
  "Open ▾",
  "打开 ▾",
  "打開 ▾",
  "열기 ▾"
 ],
 "★お気に入り": [
  "★ Favorite",
  "★ 收藏",
  "★ 收藏",
  "★ 즐겨찾기"
 ],
 "前のカードを見る": [
  "Previous card",
  "上一张卡",
  "上一張卡",
  "이전 카드 보기"
 ],
 "次のカードを見る": [
  "Next card",
  "下一张卡",
  "下一張卡",
  "다음 카드 보기"
 ],
 "本当に削除する": [
  "Really delete",
  "确定删除",
  "確定刪除",
  "정말 삭제하기"
 ],
 "UIありで保存": [
  "Save with UI",
  "带UI保存",
  "帶UI儲存",
  "UI 포함 저장"
 ],
 "UIなしで保存": [
  "Save without UI",
  "不带UI保存",
  "不帶UI儲存",
  "UI 없이 저장"
 ],
 "スマホでは共有メニューの「画像を保存」で写真フォルダに入ります": [
  "On phones, use Save Image in the share menu.",
  "手机上请在分享菜单选“保存图片”。",
  "手機上請在分享選單選「儲存圖片」。",
  "스마트폰에서는 공유 메뉴의 이미지 저장으로 사진 폴더에 들어가."
 ],
 "PNGを作成しています…": [
  "Creating PNG…",
  "正在生成PNG…",
  "正在生成PNG…",
  "PNG 만드는 중…"
 ],
 "保存用カード画像": [
  "Card image for saving",
  "保存用卡牌图片",
  "儲存用卡牌圖片",
  "저장용 카드 이미지"
 ],
 "画像を長押しして「画像を保存」でも保存できます": [
  "Long-press the image and choose Save Image.",
  "长按图片选“保存图片”也可保存。",
  "長按圖片選「儲存圖片」也可儲存。",
  "이미지를 길게 눌러 이미지 저장으로도 저장할 수 있어."
 ],
 "コードをコピー": [
  "Copy code",
  "复制代码",
  "複製代碼",
  "코드 복사"
 ],
 "プレビューを閉じる": [
  "Close preview",
  "关闭预览",
  "關閉預覽",
  "미리보기 닫기"
 ],
 "★ お気に入り中": [
  "★ Favorited",
  "★ 已收藏",
  "★ 已收藏",
  "★ 즐겨찾기 중"
 ],
 "☆ お気に入り": [
  "☆ Favorite",
  "☆ 收藏",
  "☆ 收藏",
  "☆ 즐겨찾기"
 ],
 "Xアプリでシェア": [
  "Share on X",
  "分享到X",
  "分享到X",
  "X 앱으로 공유"
 ],
 "LINEアプリでシェア": [
  "Share on LINE",
  "分享到LINE",
  "分享到LINE",
  "LINE 앱으로 공유"
 ],
 "保存に失敗しました": [
  "Save failed",
  "保存失败",
  "儲存失敗",
  "저장에 실패했어"
 ],
 "保存中…": [
  "Saving…",
  "保存中…",
  "儲存中…",
  "저장 중…"
 ],
 "保存済み": [
  "Saved",
  "已保存",
  "已儲存",
  "저장됨"
 ],
 "空き": [
  "Empty",
  "空位",
  "空位",
  "빈칸"
 ],
 "デッキ名": [
  "Deck name",
  "卡组名",
  "牌組名",
  "덱 이름"
 ],
 "デッキ名を入力": [
  "Enter deck name",
  "输入卡组名",
  "輸入牌組名",
  "덱 이름 입력"
 ],
 "LRカードは1枚だけ出陣できる": [
  "Only one LR card can fight",
  "LR卡只能单独出战",
  "LR卡只能單獨出戰",
  "LR 카드는 1장만 출전할 수 있어"
 ],
 "このカードは1枚だけで出陣する": [
  "This card fights alone",
  "这张卡单独出战",
  "這張卡單獨出戰",
  "이 카드는 혼자 출전해"
 ],
 "モンスターは最大3枚まで": [
  "Up to 3 monsters",
  "怪兽最多3张",
  "怪獸最多3張",
  "몬스터는 최대 3장까지"
 ],
 "アイテムは最大3枚まで": [
  "Up to 3 items",
  "道具最多3张",
  "道具最多3張",
  "아이템은 최대 3장까지"
 ],
 "新しいデッキを作成する": [
  "Create a new deck",
  "新建卡组",
  "新建牌組",
  "새 덱 만들기"
 ],
 "おまかせ編成でデッキを作る": [
  "Auto-build a deck",
  "自动组卡",
  "自動組卡",
  "자동 편성으로 덱 만들기"
 ],
 "デッキ編集": [
  "Edit deck",
  "编辑卡组",
  "編輯牌組",
  "덱 편집"
 ],
 "新規デッキ作成": [
  "New deck",
  "新建卡组",
  "新建牌組",
  "새 덱 만들기"
 ],
 "アイテムはアイテムガチャで手に入る": [
  "Items come from item gacha",
  "道具从道具扭蛋获得",
  "道具從道具扭蛋獲得",
  "아이템은 아이템 가챠에서 얻어"
 ],
 "まだカードがない。ガチャで集めよう。": [
  "No cards yet. Collect them in gacha.",
  "还没有卡牌，去扭蛋收集吧。",
  "還沒有卡牌，去扭蛋收集吧。",
  "아직 카드가 없어. 가챠로 모아보자."
 ],
 "モンスターを1枚以上選ぶと保存できる": [
  "Pick at least 1 monster to save",
  "至少选1张怪兽才能保存",
  "至少選1張怪獸才能儲存",
  "몬스터를 1장 이상 고르면 저장할 수 있어"
 ],
 "デッキを保存": [
  "Save deck",
  "保存卡组",
  "儲存牌組",
  "덱 저장"
 ],
 "デッキから外す": [
  "Remove from deck",
  "从卡组移除",
  "從牌組移除",
  "덱에서 빼기"
 ],
 "このカードをデッキに入れる": [
  "Add this card to deck",
  "把这张卡加入卡组",
  "把這張卡加入牌組",
  "이 카드를 덱에 넣기"
 ],
 "コレクションのまとめ": [
  "Collection summary",
  "收藏汇总",
  "收藏彙總",
  "컬렉션 요약"
 ],
 "ガチャで名前を呼ぶと、カードが集まっていく": [
  "Call names in gacha to collect cards",
  "在扭蛋呼唤名字来收集卡牌",
  "在扭蛋呼喚名字來收集卡牌",
  "가챠에서 이름을 부르면 카드가 모여"
 ],
 "レアリティ別の枚数": [
  "Count by rarity",
  "按稀有度数量",
  "按稀有度數量",
  "레어도별 장수"
 ],
 "コレクションを全部見る": [
  "See whole collection",
  "查看全部收藏",
  "查看全部收藏",
  "컬렉션 전부 보기"
 ],
 "最近手に入れたカード": [
  "Recently obtained",
  "最近获得的卡牌",
  "最近獲得的卡牌",
  "최근 얻은 카드"
 ],
 "使うカードを選ぶ": [
  "Choose a card to use",
  "选择要用的卡牌",
  "選擇要用的卡牌",
  "사용할 카드 선택"
 ],
 "モンスターカードがない": [
  "No monster cards",
  "没有怪兽卡",
  "沒有怪獸卡",
  "몬스터 카드가 없어"
 ],
 "タイプ相性表": [
  "Element chart",
  "属性相克表",
  "屬性相剋表",
  "타입 상성표"
 ],
 "属性相性表を閉じる": [
  "Close element chart",
  "关闭属性相克表",
  "關閉屬性相剋表",
  "속성 상성표 닫기"
 ],
 "CPU対戦を選ぶ": [
  "Choose CPU battle",
  "选择CPU对战",
  "選擇CPU對戰",
  "CPU 대전 선택"
 ],
 "野生の敵と気軽にバトル": [
  "Casual battle with wild foes",
  "轻松和野生敌人对战",
  "輕鬆和野生敵人對戰",
  "야생 적과 가볍게 배틀"
 ],
 "オンラインで気軽に対戦": [
  "Casual online battle",
  "轻松在线对战",
  "輕鬆線上對戰",
  "온라인으로 가볍게 대전"
 ],
 "ルームコードで友達と対戦": [
  "Battle friends with a room code",
  "用房间代码和朋友对战",
  "用房間代碼和朋友對戰",
  "룸 코드로 친구와 대전"
 ],
 "難易度を選ぼう": [
  "Choose difficulty",
  "选择难度",
  "選擇難度",
  "난이도를 골라줘"
 ],
 "よわい": [
  "Weak",
  "弱",
  "弱",
  "약함"
 ],
 "つよい": [
  "Strong",
  "强",
  "強",
  "강함"
 ],
 "鬼つよ": [
  "Demon strong",
  "鬼强",
  "鬼強",
  "귀신 강함"
 ],
 "出撃チーム": [
  "Battle team",
  "出战队伍",
  "出戰隊伍",
  "출전 팀"
 ],
 "ロックオン": [
  "Lock on",
  "锁定",
  "鎖定",
  "록온"
 ],
 "勝利条件": [
  "Win condition",
  "胜利条件",
  "勝利條件",
  "승리 조건"
 ],
 "ラウンド": [
  "Round",
  "回合",
  "回合",
  "라운드"
 ],
 "ラウンド開始！": [
  "Round start!",
  "回合开始！",
  "回合開始！",
  "라운드 시작!"
 ],
 "アイテムチャンス": [
  "Item chance",
  "道具机会",
  "道具機會",
  "아이템 찬스"
 ],
 "自由に戦ってみよう！": [
  "Fight freely!",
  "自由战斗吧！",
  "自由戰鬥吧！",
  "자유롭게 싸워보자!"
 ],
 "終わる": [
  "Finish",
  "结束",
  "結束",
  "끝내기"
 ],
 "ルームコードを入れてね": [
  "Enter the room code",
  "输入房间代码",
  "輸入房間代碼",
  "룸 코드를 넣어줘"
 ],
 "ルームコードを入力": [
  "Enter room code",
  "输入房间代码",
  "輸入房間代碼",
  "룸 코드 입력"
 ],
 "ルームコード（空欄で部屋を作る）": [
  "Room code (blank creates a room)",
  "房间代码（留空创建房间）",
  "房間代碼（留空建立房間）",
  "룸 코드 (비우면 방 만들기)"
 ],
 "相手のルームコードを入力して入ろう。": [
  "Enter their room code to join.",
  "输入对方的房间代码加入。",
  "輸入對方的房間代碼加入。",
  "상대 룸 코드를 입력해서 들어가자."
 ],
 "このコードを相手に伝えて、カスタムマッチで入力してもらおう": [
  "Tell them this code and have them enter it in custom match.",
  "把这个代码告诉对方，让他在自定义对战输入。",
  "把這個代碼告訴對方，讓他在自訂對戰輸入。",
  "이 코드를 상대에게 알려서 커스텀 매치에서 입력하게 하자."
 ],
 "順位を共有": [
  "Share rank",
  "分享排名",
  "分享排名",
  "순위 공유"
 ],
 "マッチング開始": [
  "Start matching",
  "开始匹配",
  "開始配對",
  "매칭 시작"
 ],
 "対戦相手を探しにいこう": [
  "Find an opponent",
  "去找对手",
  "去找對手",
  "대전 상대 찾으러 가자"
 ],
 "ランキング": [
  "Ranking",
  "排行榜",
  "排行榜",
  "랭킹"
 ],
 "何もしない": [
  "Do nothing",
  "什么都不做",
  "什麼都不做",
  "아무것도 안 하기"
 ],
 "降参": [
  "Surrender",
  "认输",
  "認輸",
  "항복"
 ],
 "回復": [
  "Heal",
  "回复",
  "回復",
  "회복"
 ],
 "蘇生": [
  "Revive",
  "复活",
  "復活",
  "부활"
 ],
 "単体": [
  "Single",
  "单体",
  "單體",
  "단일"
 ],
 "全体": [
  "All",
  "全体",
  "全體",
  "전체"
 ],
 "近単": [
  "Near / single",
  "近/单",
  "近/單",
  "근/단일"
 ],
 "遠単": [
  "Far / single",
  "远/单",
  "遠/單",
  "원/단일"
 ],
 "近全": [
  "Near / all",
  "近/全",
  "近/全",
  "근/전체"
 ],
 "遠全": [
  "Far / all",
  "远/全",
  "遠/全",
  "원/전체"
 ],
 "単体回復": [
  "Single heal",
  "单体回复",
  "單體回復",
  "단일 회복"
 ],
 "全体回復": [
  "Party heal",
  "全体回复",
  "全體回復",
  "전체 회복"
 ],
 "単体蘇生": [
  "Single revive",
  "单体复活",
  "單體復活",
  "단일 부활"
 ],
 "全体蘇生": [
  "Party revive",
  "全体复活",
  "全體復活",
  "전체 부활"
 ],
 "ファイア": [
  "Fire",
  "火",
  "火",
  "파이어"
 ],
 "ウォータ": [
  "Water",
  "水",
  "水",
  "워터"
 ],
 "ウィンド": [
  "Wind",
  "风",
  "風",
  "윈드"
 ],
 "エレキ": [
  "Electric",
  "电",
  "電",
  "일렉"
 ],
 "グラウンド": [
  "Ground",
  "地",
  "地",
  "그라운드"
 ],
 "サイコ": [
  "Psychic",
  "超能",
  "超能",
  "사이코"
 ],
 "ダークネス": [
  "Darkness",
  "暗",
  "暗",
  "다크니스"
 ],
 "ホラー": [
  "Horror",
  "恐怖",
  "恐怖",
  "호러"
 ],
 "ラブリー": [
  "Lovely",
  "可爱",
  "可愛",
  "러블리"
 ],
 "クリーピー": [
  "Creepy",
  "诡异",
  "詭異",
  "크리피"
 ],
 "フェイカー": [
  "Faker",
  "伪装",
  "偽裝",
  "페이커"
 ],
 "ノーン": [
  "None",
  "无",
  "無",
  "논"
 ],
 "ブレイブ": [
  "Brave",
  "勇者",
  "勇者",
  "브레이브"
 ],
 "ドラゴン": [
  "Dragon",
  "龙",
  "龍",
  "드래곤"
 ],
 "メタル": [
  "Metal",
  "金属",
  "金屬",
  "메탈"
 ],
 "ホーリー": [
  "Holy",
  "圣",
  "聖",
  "홀리"
 ],
 "すくみ": [
  "Flinch",
  "畏缩",
  "畏縮",
  "풀죽음"
 ],
 "麻痺": [
  "Paralysis",
  "麻痹",
  "麻痺",
  "마비"
 ],
 "混乱": [
  "Confusion",
  "混乱",
  "混亂",
  "혼란"
 ],
 "幻": [
  "Illusion",
  "幻觉",
  "幻覺",
  "환상"
 ],
 "やけど": [
  "Burn",
  "灼伤",
  "灼傷",
  "화상"
 ],
 "毒": [
  "Poison",
  "毒",
  "毒",
  "독"
 ],
 "呪い": [
  "Curse",
  "诅咒",
  "詛咒",
  "저주"
 ],
 "凍結": [
  "Freeze",
  "冻结",
  "凍結",
  "동결"
 ],
 "封印": [
  "Seal",
  "封印",
  "封印",
  "봉인"
 ],
 "恐怖": [
  "Fear",
  "恐惧",
  "恐懼",
  "공포"
 ],
 "興奮": [
  "Excite",
  "兴奋",
  "興奮",
  "흥분"
 ],
 "石化": [
  "Petrify",
  "石化",
  "石化",
  "석화"
 ],
 "激怒": [
  "Rage",
  "激怒",
  "激怒",
  "격노"
 ],
 "出血": [
  "Bleed",
  "出血",
  "出血",
  "출혈"
 ],
 "ねむけ": [
  "Drowsy",
  "困倦",
  "睏倦",
  "졸림"
 ],
 "拘束": [
  "Bind",
  "束缚",
  "束縛",
  "구속"
 ],
 "購入に失敗しました": [
  "Purchase failed",
  "购买失败",
  "購買失敗",
  "구매에 실패했어"
 ],
 "購入中…": [
  "Buying…",
  "购买中…",
  "購買中…",
  "구매 중…"
 ],
 "CP不足": [
  "Not enough CP",
  "CP不足",
  "CP不足",
  "CP 부족"
 ],
 "使う！": [
  "Use it!",
  "使用！",
  "使用！",
  "사용!"
 ],
 "使ってる…": [
  "Using…",
  "使用中…",
  "使用中…",
  "사용 중…"
 ],
 "確認中…": [
  "Checking…",
  "确认中…",
  "確認中…",
  "확인 중…"
 ],
 "受け取り中…": [
  "Claiming…",
  "领取中…",
  "領取中…",
  "받는 중…"
 ],
 "失敗した": [
  "Failed",
  "失败了",
  "失敗了",
  "실패했어"
 ],
 "タップで閉じる": [
  "Tap to close",
  "点按关闭",
  "點按關閉",
  "탭해서 닫기"
 ],
 "入れてる…": [
  "Inserting…",
  "放入中…",
  "放入中…",
  "넣는 중…"
 ],
 "入れる！": [
  "Insert!",
  "放入！",
  "放入！",
  "넣기!"
 ],
 "プレミアム化": [
  "Premiumize",
  "高级化",
  "高級化",
  "프리미엄화"
 ],
 "オフ": [
  "Off",
  "关",
  "關",
  "오프"
 ],
 "使うカードを選んでね": [
  "Choose a card to use it on",
  "选择要用的卡牌",
  "選擇要用的卡牌",
  "사용할 카드를 골라줘"
 ],
 "カードに使うとステータス強化分が全部元に戻る。アイコンと数の表示もなくなる。": [
  "Using it resets all stat boosts and removes their icons.",
  "对卡牌使用后，能力强化全部还原，图标和数字也消失。",
  "對卡牌使用後，能力強化全部還原，圖示和數字也消失。",
  "카드에 쓰면 스테이터스 강화가 전부 원래대로 돌아가고 아이콘과 숫자 표시도 사라져."
 ],
 "まだ強化したカードがないよ。": [
  "No boosted cards yet.",
  "还没有强化过的卡牌。",
  "還沒有強化過的卡牌。",
  "아직 강화한 카드가 없어."
 ],
 "カードに使うとぼうぎょ+1。ステータス強化はこうげき・ぼうぎょ・すばやさ合わせて+10まで。": [
  "Defense +1. Total stat boosts cap at +10.",
  "防御+1。能力强化合计最多+10。",
  "防禦+1。能力強化合計最多+10。",
  "카드에 쓰면 방어+1. 스테이터스 강화는 합계 +10까지."
 ],
 "カードに使うとすばやさ+1。ステータス強化はこうげき・ぼうぎょ・すばやさ合わせて+10まで。": [
  "Speed +1. Total stat boosts cap at +10.",
  "速度+1。能力强化合计最多+10。",
  "速度+1。能力強化合計最多+10。",
  "카드에 쓰면 속도+1. 스테이터스 강화는 합계 +10까지."
 ],
 "まずパワーベリーを買ってね。買ったらここでカードを選んで使えるよ。": [
  "Buy a Power Berry first, then pick a card here.",
  "先买力量莓，买好后在这里选卡使用。",
  "先買力量莓，買好後在這裡選卡使用。",
  "먼저 파워베리를 사줘. 사면 여기서 카드를 골라 쓸 수 있어."
 ],
 "まずカチコチメロンを買ってね。": [
  "Buy a hard melon first.",
  "先买硬瓜。",
  "先買硬瓜。",
  "먼저 카치코치멜론을 사줘."
 ],
 "まずスピードグレープを買ってね。": [
  "Buy a Speed Grape first.",
  "先买速度葡萄。",
  "先買速度葡萄。",
  "먼저 스피드그레이프를 사줘."
 ],
 "まずプレミアムスリーブを買ってね。買ったらここでカードを選んで入れられるよ。": [
  "Buy a premium sleeve first, then pick a card here.",
  "先买高级卡套，买好后在这里选卡放入。",
  "先買高級卡套，買好後在這裡選卡放入。",
  "먼저 프리미엄 슬리브를 사줘. 사면 여기서 카드를 골라 넣을 수 있어."
 ],
 "カードがまだないよ。ガチャしてね": [
  "No cards yet. Try gacha.",
  "还没有卡牌，去扭蛋吧。",
  "還沒有卡牌，去扭蛋吧。",
  "카드가 아직 없어. 가챠해줘."
 ],
 "入れられるカードがないよ（全部プレミアム化済みか、検索に合わない）": [
  "No cards can be inserted (all premium or no search match).",
  "没有可放入的卡牌（全部已高级化或不符合搜索）。",
  "沒有可放入的卡牌（全部已高級化或不符合搜尋）。",
  "넣을 수 있는 카드가 없어 (전부 프리미엄화됐거나 검색에 안 맞아)."
 ],
 "強化分が全部元に戻り、アイコンと数の表示もなくなる。": [
  "All boosts reset and their icons disappear.",
  "强化全部还原，图标和数字消失。",
  "強化全部還原，圖示和數字消失。",
  "강화분이 전부 원래대로 돌아가고 아이콘과 숫자 표시도 사라져."
 ],
 "プレミアムスリーブ1枚を使う。元に戻せないよ。": [
  "Uses 1 premium sleeve. Cannot be undone.",
  "使用1张高级卡套，无法还原。",
  "使用1張高級卡套，無法還原。",
  "프리미엄 슬리브 1장을 사용해. 되돌릴 수 없어."
 ],
 "こうげき+1！": [
  "Attack +1!",
  "攻击+1！",
  "攻擊+1！",
  "공격+1!"
 ],
 "リセット！": [
  "Reset!",
  "重置！",
  "重置！",
  "리셋!"
 ],
 "ミッションの種類": [
  "Mission type",
  "任务种类",
  "任務種類",
  "미션 종류"
 ],
 "読み込めなかった": [
  "Could not load",
  "无法加载",
  "無法載入",
  "불러올 수 없었어"
 ],
 "ミッションなし": [
  "No missions",
  "没有任务",
  "沒有任務",
  "미션 없음"
 ],
 "できなかった": [
  "Could not do it",
  "没能完成",
  "沒能完成",
  "할 수 없었어"
 ],
 "そのIDのプレイヤーが見つからない": [
  "No player with that ID",
  "找不到该ID的玩家",
  "找不到該ID的玩家",
  "그 ID의 플레이어를 찾을 수 없어"
 ],
 "申請した！": [
  "Request sent!",
  "已申请！",
  "已申請！",
  "신청했어!"
 ],
 "フレンドになった！": [
  "You are friends now!",
  "成为好友了！",
  "成為好友了！",
  "친구가 됐어!"
 ],
 "拒否した": [
  "Rejected",
  "已拒绝",
  "已拒絕",
  "거절했어"
 ],
 "ギフトを送った！チケット1枚＋100CP": [
  "Gift sent! 1 ticket + 100 CP",
  "已送礼物！券1张＋100CP",
  "已送禮物！券1張＋100CP",
  "선물을 보냈어! 티켓 1장＋100CP"
 ],
 "ギフトはないよ": [
  "No gifts",
  "没有礼物",
  "沒有禮物",
  "선물이 없어"
 ],
 "フレンドのQRじゃないみたい": [
  "That does not look like a friend QR",
  "这好像不是好友二维码",
  "這好像不是好友QR碼",
  "친구 QR이 아닌 것 같아"
 ],
 "カメラを使えなかった。ID入力で探してね": [
  "Camera unavailable. Search by ID.",
  "无法使用相机，请用ID查找。",
  "無法使用相機，請用ID尋找。",
  "카메라를 쓸 수 없었어. ID 입력으로 찾아줘."
 ],
 "QRを閉じる": [
  "Close QR",
  "关闭二维码",
  "關閉QR碼",
  "QR 닫기"
 ],
 "QRを見せる": [
  "Show QR",
  "显示二维码",
  "顯示QR碼",
  "QR 보여주기"
 ],
 "IDをコピーした！": [
  "ID copied!",
  "已复制ID！",
  "已複製ID！",
  "ID를 복사했어!"
 ],
 "コピーできなかった": [
  "Could not copy",
  "无法复制",
  "無法複製",
  "복사할 수 없었어"
 ],
 "相手のID": [
  "Their ID",
  "对方ID",
  "對方ID",
  "상대 ID"
 ],
 "検索中…": [
  "Searching…",
  "搜索中…",
  "搜尋中…",
  "검색 중…"
 ],
 "カメラ起動中…": [
  "Starting camera…",
  "启动相机中…",
  "啟動相機中…",
  "카메라 시작 중…"
 ],
 "QR読取": [
  "Scan QR",
  "扫描二维码",
  "掃描QR碼",
  "QR 읽기"
 ],
 "送信済み": [
  "Sent",
  "已发送",
  "已傳送",
  "전송됨"
 ],
 "申請中": [
  "Requesting",
  "申请中",
  "申請中",
  "신청 중"
 ],
 "受け取れなかった。もう一度試してね。": [
  "Could not claim. Please try again.",
  "无法领取，请重试。",
  "無法領取，請重試。",
  "받을 수 없었어. 다시 시도해줘."
 ],
 "受け取れなかった": [
  "Could not claim",
  "无法领取",
  "無法領取",
  "받을 수 없었어"
 ],
 "限定カードを手に入れた！": [
  "Got a limited card!",
  "获得限定卡牌！",
  "獲得限定卡牌！",
  "한정 카드를 얻었어!"
 ],
 "その限定カードはもう持っているよ。": [
  "You already own that limited card.",
  "你已经有那张限定卡了。",
  "你已經有那張限定卡了。",
  "그 한정 카드는 이미 가지고 있어."
 ],
 "そのあいことばはもう使っているよ。": [
  "That password was already used.",
  "这个口令已经用过了。",
  "這個口令已經用過了。",
  "그 암호는 이미 사용했어."
 ],
 "あいことばが合わなかった。": [
  "That password did not match.",
  "口令不对。",
  "口令不對。",
  "암호가 맞지 않았어."
 ],
 "あいことばを送る": [
  "Send password",
  "发送口令",
  "傳送口令",
  "암호 보내기"
 ],
 "プレゼントを受け取る": [
  "Claim present",
  "领取礼物",
  "領取禮物",
  "선물 받기"
 ],
 "・ プレゼント受取済み": [
  "・ Present claimed",
  "・ 礼物已领取",
  "・ 禮物已領取",
  "・ 선물 받음"
 ],
 "サウンド設定": [
  "Sound settings",
  "声音设置",
  "聲音設定",
  "사운드 설정"
 ],
 "FPS設定": [
  "FPS settings",
  "FPS设置",
  "FPS設定",
  "FPS 설정"
 ],
 "FPSを選ぶ": [
  "Choose FPS",
  "选择FPS",
  "選擇FPS",
  "FPS 선택"
 ],
 "軽い": [
  "Light",
  "轻量",
  "輕量",
  "가벼움"
 ],
 "標準": [
  "Standard",
  "标准",
  "標準",
  "표준"
 ],
 "なめらか": [
  "Smooth",
  "流畅",
  "流暢",
  "부드러움"
 ],
 "ホーム背景とBGM設定": [
  "Home background and BGM",
  "主页背景与BGM",
  "主頁背景與BGM",
  "홈 배경과 BGM 설정"
 ],
 "ホーム背景を選ぶ": [
  "Choose home background",
  "选择主页背景",
  "選擇主頁背景",
  "홈 배경 선택"
 ],
 "明るい城下町": [
  "Bright castle town",
  "明亮的城下町",
  "明亮的城下町",
  "밝은 성하마을"
 ],
 "城下町": [
  "Castle town",
  "城下町",
  "城下町",
  "성하마을"
 ],
 "羊皮紙": [
  "Parchment",
  "羊皮纸",
  "羊皮紙",
  "양피지"
 ],
 "ホームBGMを選ぶ": [
  "Choose home BGM",
  "选择主页BGM",
  "選擇主頁BGM",
  "홈 BGM 선택"
 ],
 "ランダム": [
  "Random",
  "随机",
  "隨機",
  "랜덤"
 ],
 "いつもの曲": [
  "Usual song",
  "平常的曲子",
  "平常的曲子",
  "평소 곡"
 ],
 "パフォーマンス設定": [
  "Performance settings",
  "性能设置",
  "效能設定",
  "퍼포먼스 설정"
 ],
 "名前を決める": [
  "Choose your name",
  "决定名字",
  "決定名字",
  "이름 정하기"
 ],
 "名前とアバターを決める": [
  "Choose name and avatar",
  "决定名字和头像",
  "決定名字和頭像",
  "이름과 아바타 정하기"
 ],
 "姿を選んでね": [
  "Choose your look",
  "选择形象",
  "選擇形象",
  "모습을 골라줘"
 ],
 "この姿で決定！": [
  "Use this look!",
  "就这个形象！",
  "就這個形象！",
  "이 모습으로 결정!"
 ],
 "← 名前へ": [
  "← Name",
  "← 名字",
  "← 名字",
  "← 이름으로"
 ],
 "タップしてゲームをはじめる": [
  "Tap to start the game",
  "点按开始游戏",
  "點按開始遊戲",
  "탭해서 게임 시작"
 ],
 "レベルアップ！": [
  "Level up!",
  "升级！",
  "升級！",
  "레벨 업!"
 ],
 "CPとガチャチケットをもらった！": [
  "Got CP and gacha tickets!",
  "获得CP和扭蛋券！",
  "獲得CP和扭蛋券！",
  "CP와 가챠 티켓을 받았어!"
 ],
 "マイコレ": [
  "My Collection",
  "我的收藏",
  "我的收藏",
  "마이콜레"
 ],
 "マイプロフィール": [
  "My profile",
  "我的资料",
  "我的資料",
  "마이 프로필"
 ],
 "公開設定": [
  "Privacy",
  "公开设置",
  "公開設定",
  "공개 설정"
 ],
 "コメント": [
  "Comments",
  "评论",
  "留言",
  "댓글"
 ],
 "使用中": [
  "In use",
  "使用中",
  "使用中",
  "사용 중"
 ],
 "シークレット称号": [
  "Secret title",
  "秘密称号",
  "秘密稱號",
  "시크릿 칭호"
 ],
 "モンスターの名前を入れよう": [
  "Enter a monster name",
  "输入怪兽名字",
  "輸入怪獸名字",
  "몬스터 이름을 넣어보자"
 ],
 "好きなモンスターの名前を入れてみて。同じ名前は、いつも同じカードになるよ。チケットは毎日ログインで100枚もらえるよ。": [
  "Enter any monster name. The same name always makes the same card. Daily login gives 100 tickets.",
  "输入喜欢的怪兽名字。同名总是变成同一张卡。每日登录得100张券。",
  "輸入喜歡的怪獸名字。同名總是變成同一張卡。每日登入得100張券。",
  "좋아하는 몬스터 이름을 넣어봐. 같은 이름은 항상 같은 카드가 돼. 티켓은 매일 로그인하면 100장 받아."
 ],
 "入れた！": [
  "Inserted!",
  "放进去了！",
  "放進去了！",
  "넣었어!"
 ],
 "上の段へ入れよう": [
  "Put it in the top slot",
  "放进上层",
  "放進上層",
  "위 칸에 넣어보자"
 ],
 "チケットをクリックするか、上の段へドラッグしてね。": [
  "Click the ticket or drag it to the top slot.",
  "点击券，或拖到上层。",
  "點擊券，或拖到上層。",
  "티켓을 클릭하거나 위 칸으로 드래그해줘."
 ],
 "ここ！ 上の段": [
  "Here! Top slot",
  "这里！上层",
  "這裡！上層",
  "여기! 위 칸"
 ],
 "生まれてるよ。どんな姿になるかな。": [
  "It is being born. What will it look like?",
  "正在诞生，会变成什么样呢。",
  "正在誕生，會變成什麼樣呢。",
  "태어나고 있어. 어떤 모습이 될까."
 ],
 "モンスター入手！": [
  "Monster obtained!",
  "获得怪兽！",
  "獲得怪獸！",
  "몬스터 획득!"
 ],
 "はじめてのカードゲットだ！ レアリティはN・R・SR・SSR・UR・LRの6段階。LRはめったに出ないよ。": [
  "Your first card! Rarities run N, R, SR, SSR, UR, LR. LR is very rare.",
  "第一张卡！稀有度有N、R、SR、SSR、UR、LR六档，LR很少出现。",
  "第一張卡！稀有度有N、R、SR、SSR、UR、LR六檔，LR很少出現。",
  "첫 카드 획득! 레어도는 N·R·SR·SSR·UR·LR 6단계. LR은 좀처럼 안 나와."
 ],
 "カードの見方": [
  "How to read cards",
  "卡牌看法",
  "卡牌看法",
  "카드 보는 법"
 ],
 "モンスターにはアビリティとわざが2つあるよ！ Aはこうげき、Bはぼうぎょ、Sはすばやさ。黄緑の星がアビリティだよ。": [
  "Monsters have an ability and 2 moves! A is attack, B defense, S speed. The yellow-green star is the ability.",
  "怪兽有能力和2个招式！A是攻击，B是防御，S是速度。黄绿星是能力。",
  "怪獸有能力和2個招式！A是攻擊，B是防禦，S是速度。黃綠星是能力。",
  "몬스터에게는 어빌리티와 기술 2개가 있어! A는 공격, B는 방어, S는 속도. 연두색 별이 어빌리티야."
 ],
 "次はアイテムを引こう": [
  "Next, draw an item",
  "接下来抽道具",
  "接下來抽道具",
  "다음은 아이템을 뽑자"
 ],
 "アイテムも名前から生まれるよ。「もう一度ガチャ」を押して。": [
  "Items are also born from names. Press Gacha again.",
  "道具也从名字诞生。按“再扭一次”。",
  "道具也從名字誕生。按「再扭一次」。",
  "아이템도 이름에서 태어나. 다시 가챠를 눌러줘."
 ],
 "アイテムの名前を入れよう": [
  "Enter an item name",
  "输入道具名字",
  "輸入道具名字",
  "아이템 이름을 넣어보자"
 ],
 "アイテムの効果は名前通り。「回復ポーション」は回復、「毒薬」は毒。好きな名前を入れて。": [
  "Item effects match their names. A healing potion heals, poison poisons. Enter any name.",
  "道具效果和名字一致。回复药水回复，毒药放毒。输入喜欢的名字。",
  "道具效果和名字一致。回復藥水回復，毒藥放毒。輸入喜歡的名字。",
  "아이템 효과는 이름 그대로야. 회복 포션은 회복, 독약은 독. 좋아하는 이름을 넣어줘."
 ],
 "下の段がアイテム": [
  "Bottom slot is items",
  "下层是道具",
  "下層是道具",
  "아래 칸이 아이템"
 ],
 "下の段へ入れよう": [
  "Put it in the bottom slot",
  "放进下层",
  "放進下層",
  "아래 칸에 넣어보자"
 ],
 "チケットをクリックするか、下の段へドラッグしてね。": [
  "Click the ticket or drag it to the bottom slot.",
  "点击券，或拖到下层。",
  "點擊券，或拖到下層。",
  "티켓을 클릭하거나 아래 칸으로 드래그해줘."
 ],
 "ここ！ 下の段": [
  "Here! Bottom slot",
  "这里！下层",
  "這裡！下層",
  "여기! 아래 칸"
 ],
 "上の段に入っちゃった。「取り出す」を押して。": [
  "It went in the top slot. Press Take out.",
  "放进上层了，按“取出”。",
  "放進上層了，按「取出」。",
  "위 칸에 들어가 버렸어. 꺼내기를 눌러줘."
 ],
 "生まれてるよ。名前通りの効果になるかな。": [
  "It is being born. Will the effect match its name?",
  "正在诞生，效果会和名字一致吗。",
  "正在誕生，效果會和名字一致嗎。",
  "태어나고 있어. 이름대로 효과가 될까."
 ],
 "アイテム入手！": [
  "Item obtained!",
  "获得道具！",
  "獲得道具！",
  "아이템 획득!"
 ],
 "アイテムもゲットだ！ 効果は名前通りになってるかな。": [
  "Item get! Does the effect match its name?",
  "道具也到手了！效果和名字一致吗。",
  "道具也到手了！效果和名字一致嗎。",
  "아이템도 획득! 효과는 이름대로 됐을까."
 ],
 "変身するアイテムもあるよ": [
  "Some items transform you",
  "也有变身道具",
  "也有變身道具",
  "변신하는 아이템도 있어"
 ],
 "メガストーンみたいな変身アイテムもあるよ。アイテムは3枚まで持ち込めて、1試合に最大3枚まで使えるよ。": [
  "There are transform items like Mega Stones. Bring up to 3 items and use up to 3 per match.",
  "也有超级石那样的变身道具。最多带3个道具，一场最多用3个。",
  "也有超級石那樣的變身道具。最多帶3個道具，一場最多用3個。",
  "메가스톤 같은 변신 아이템도 있어. 아이템은 3장까지 가져가고 한 경기에 최대 3장까지 쓸 수 있어."
 ],
 "バトルへ行こう": [
  "Let us go battle",
  "去对战吧",
  "去對戰吧",
  "배틀하러 가자"
 ],
 "下の「バトル」を押そう": [
  "Press Battle below",
  "按下面的“对战”",
  "按下面的「對戰」",
  "아래 배틀을 누르자"
 ],
 "引いたカードで戦おう。下の「バトル」を押してね。": [
  "Fight with your cards. Press Battle below.",
  "用抽到的卡战斗。按下面的“对战”。",
  "用抽到的卡戰鬥。按下面的「對戰」。",
  "뽑은 카드로 싸우자. 아래 배틀을 눌러줘."
 ],
 "画面切り替え": [
  "Switch screen",
  "切换画面",
  "切換畫面",
  "화면 전환"
 ],
 "CPU対戦を選ぼう": [
  "Choose CPU battle",
  "选择CPU对战",
  "選擇CPU對戰",
  "CPU 대전을 고르자"
 ],
 "まずはCPU対戦だよ。": [
  "First, a CPU battle.",
  "先来CPU对战。",
  "先來CPU對戰。",
  "먼저 CPU 대전이야."
 ],
 "最初は「よわい」がおすすめ。慣れたら鬼つよにも挑戦してね。": [
  "Start with Weak. Try Demon strong when ready.",
  "先选“弱”，熟练后挑战鬼强。",
  "先選「弱」，熟練後挑戰鬼強。",
  "처음에는 약함이 추천이야. 익숙해지면 귀신 강함에도 도전해줘."
 ],
 "3対3だよ。モンスター3枚、アイテム3枚まで持ち込めるよ。": [
  "3 vs 3. Bring 3 monsters and up to 3 items.",
  "3对3。带3张怪兽，最多3个道具。",
  "3對3。帶3張怪獸，最多3個道具。",
  "3대3이야. 몬스터 3장, 아이템 3장까지 가져갈 수 있어."
 ],
 "いいね！": [
  "Nice!",
  "不错！",
  "不錯！",
  "좋아!"
 ],
 "よし、さっそくバトルしてみよう！": [
  "All right, let us battle!",
  "好，马上开始对战！",
  "好，馬上開始對戰！",
  "좋아, 바로 배틀해보자!"
 ],
 "ロックオンしよう": [
  "Lock on",
  "锁定目标",
  "鎖定目標",
  "록온하자"
 ],
 "赤い照準が狙いだよ。倒したい相手をタップしてね。": [
  "The red sight is your target. Tap the foe you want to beat.",
  "红色准星是目标，点按想打倒的对手。",
  "紅色準星是目標，點按想打倒的對手。",
  "빨간 조준이 목표야. 쓰러뜨리고 싶은 상대를 탭해줘."
 ],
 "バトル画面の見方": [
  "Battle screen guide",
  "对战画面看法",
  "對戰畫面看法",
  "배틀 화면 보는 법"
 ],
 "相手全員を倒せば勝ちだよ。": [
  "Beat all foes to win.",
  "打倒全部对手就赢了。",
  "打倒全部對手就贏了。",
  "상대 전원을 쓰러뜨리면 승리야."
 ],
 "HPバー": [
  "HP bar",
  "HP条",
  "HP條",
  "HP 바"
 ],
 "HPバーの見方": [
  "HP bar guide",
  "HP条看法",
  "HP條看法",
  "HP 바 보는 법"
 ],
 "カードの下の緑がHPだよ。0になると倒れるよ。": [
  "Green under the card is HP. At 0 it falls.",
  "卡牌下面的绿色是HP，变成0就倒下。",
  "卡牌下面的綠色是HP，變成0就倒下。",
  "카드 아래 초록이 HP야. 0이 되면 쓰러져."
 ],
 "ステータスの見方": [
  "Stats guide",
  "能力看法",
  "能力看法",
  "스테이터스 보는 법"
 ],
 "Aこうげき、Bぼうぎょ、Sすばやさ。速い順に動くよ。赤い三角はアップ、青い三角はダウンだよ。": [
  "A attack, B defense, S speed. Faster moves first. Red triangles are up, blue are down.",
  "A攻击，B防御，S速度。速度快的先行动。红三角上升，蓝三角下降。",
  "A攻擊，B防禦，S速度。速度快的先行動。紅三角上升，藍三角下降。",
  "A 공격, B 방어, S 속도. 빠른 순서로 움직여. 빨간 삼각형은 업, 파란 삼각형은 다운이야."
 ],
 "アビリティ・属性": [
  "Ability and element",
  "能力与属性",
  "能力與屬性",
  "어빌리티·속성"
 ],
 "アビリティと属性": [
  "Ability and element",
  "能力与属性",
  "能力與屬性",
  "어빌리티와 속성"
 ],
 "黄緑の星がアビリティだよ。わざの印は効き具合、◎ほど大ダメージだよ。": [
  "The yellow-green star is the ability. Move marks show effectiveness; ◎ means big damage.",
  "黄绿星是能力。招式标记表示效果，◎伤害大。",
  "黃綠星是能力。招式標記表示效果，◎傷害大。",
  "연두색 별이 어빌리티야. 기술 표시는 효과 정도, ◎일수록 큰 데미지야."
 ],
 "わざ・威力・CT": [
  "Moves, power, CT",
  "招式、威力、CT",
  "招式、威力、CT",
  "기술·위력·CT"
 ],
 "わざを選ぼう": [
  "Choose a move",
  "选择招式",
  "選擇招式",
  "기술을 고르자"
 ],
 "オレンジ数字が威力だよ。CTが付いたわざは、次に使えるまで待つよ。さあ、実際に攻撃してみよう！": [
  "Orange numbers are power. CT moves need a wait before reuse. Now attack!",
  "橙色数字是威力。带CT的招式要等才能再用。现在攻击吧！",
  "橙色數字是威力。帶CT的招式要等才能再用。現在攻擊吧！",
  "주황 숫자가 위력이야. CT가 붙은 기술은 다시 쓸 때까지 기다려야 해. 자, 실제로 공격해보자!"
 ],
 "アイテムを使おう": [
  "Use an item",
  "使用道具",
  "使用道具",
  "아이템을 사용하자"
 ],
 "アイテムチャンスだ！毎ターン確率でアイテムチャンスが来るんだ。アイテムチャンスではアイテムを1枚だけ使うことができるよ、さっそく使ってみよう！": [
  "Item chance! It comes by chance each turn, and you can use 1 item. Try it now!",
  "道具机会！每回合有概率出现，可用1个道具。马上试试！",
  "道具機會！每回合有機率出現，可用1個道具。馬上試試！",
  "아이템 찬스야! 매 턴 확률로 오고, 아이템을 1장만 쓸 수 있어. 바로 사용해보자!"
 ],
 "使用しないで戻る": [
  "Back without using",
  "不使用返回",
  "不使用返回",
  "사용하지 않고 돌아가기"
 ],
 "ここからは自由だよ。ランクマッチや降臨にも挑戦してみてね。": [
  "From here you are free. Try ranked matches and raids too.",
  "接下来自由行动，也试试排位和降临。",
  "接下來自由行動，也試試排位和降臨。",
  "여기부터는 자유야. 랭크 매치나 강림에도 도전해줘."
 ],
 "チュートリアルの案内": [
  "Tutorial guide",
  "教程引导",
  "教學引導",
  "튜토리얼 안내"
 ],
 "ガチャチュートリアルをはじめる": [
  "Start gacha tutorial",
  "开始扭蛋教程",
  "開始扭蛋教學",
  "가챠 튜토리얼 시작"
 ],
 "チュートリアルをスキップする": [
  "Skip tutorial",
  "跳过教程",
  "跳過教學",
  "튜토리얼 건너뛰기"
 ],
 "チュートリアルをもう一度はじめる": [
  "Restart tutorial",
  "重新开始教程",
  "重新開始教學",
  "튜토리얼 다시 시작"
 ],
 "ぼくはチュリア！名前を入れてカードを作って、そのカードで戦うゲームだよ。上の段はモンスター、下の段はアイテムだよ。": [
  "I'm Churia! Enter a name to make a card, then battle with it. Top slot is monsters, bottom is items.",
  "我是チュリア！输入名字制作卡牌，再用它来对战。上段是怪兽，下段是道具。",
  "我是チュリア！輸入名字製作卡牌，再用它來對戰。上段是怪獸，下段是道具。",
  "나는 튜리아! 이름을 넣어 카드를 만들고 그 카드로 배틀하는 게임이야. 위 칸은 몬스터, 아래 칸은 아이템이야."
 ],
 "ネームドットアリーナの世界へようこそ！ぼくはチュリア！この世界の案内役さ": [
  "Welcome to Name Dot Arena! I am Churia, your guide!",
  "欢迎来到ネームドットアリーナ！我是チュリア，这个世界的向导！",
  "歡迎來到ネームドットアリーナ！我是チュリア，這個世界的嚮導！",
  "네임닷아레나 세계에 온 걸 환영해! 나는 츄리아! 이 세계의 안내역이야"
 ],
 "能力が上がると赤くなって、下がると逆に青くなるよ。": [
  "Stats turn red when up and blue when down.",
  "能力上升变红，下降变蓝。",
  "能力上升變紅，下降變藍。",
  "능력이 오르면 빨개지고, 내리면 파래져."
 ]
};
const JA_LABEL_KEY: Record<string, string> = {};
for (const [key, row] of Object.entries(EXTRA)) JA_LABEL_KEY[row[0]] = key;
// 既存辞書の日本語ラベルもDOM置換対象にする
const JA_BASE_KEY: Record<string, string> = {
  "設定":"settings","言語":"language","サウンド":"sound","マスター音量":"master","音楽":"music","効果音":"se",
  "ホーム背景":"homeBg","ホームBGM":"homeBgm","降臨":"kourin","ガチャ":"gacha","ソロプレイ":"solo","バトル":"battle",
  "カード":"cards","ショップ":"shop","共有":"share","メール":"mail","あいことば":"password","ミッション":"mission","フレンド":"friend",
};
export function t2(lang: LangCode, key: string): string {
  const row = EXTRA[key];
  if (row) return row[LANG_ORDER.indexOf(lang)] ?? row[1] ?? key;
  return DICTS[lang]?.[key] ?? DICTS.en[key] ?? ja[key] ?? key;
}
function phraseFor(lang: LangCode, jaText: string): string | null {
  const key = JA_LABEL_KEY[jaText] ?? JA_BASE_KEY[jaText];
  if (key) return t2(lang, key);
  const row = PHRASES[jaText];
  if (!row) return null;
  if (lang === "zh-CN") return row[1];
  if (lang === "zh-TW") return row[2];
  if (lang === "ko") return row[3];
  return row[0];
}
const PATTERNS: { re: RegExp; f: (lang: LangCode, m: RegExpMatchArray) => string }[] = [
  { re: /^(.+)の詳細$/, f: (l, m) => l === "zh-CN" ? `${m[1]} 的详情` : l === "zh-TW" ? `${m[1]} 的詳情` : l === "ko" ? `${m[1]} 상세` : `${m[1]} details` },
  { re: /^(.+)の詳細を見る$/, f: (l, m) => l.startsWith("zh") ? `查看 ${m[1]} 的详情` : l === "ko" ? `${m[1]} 상세 보기` : `View ${m[1]} details` },
  { re: /^(.+)をシェアする$/, f: (l, m) => l.startsWith("zh") ? `分享 ${m[1]}` : l === "ko" ? `${m[1]} 공유` : `Share ${m[1]}` },
  { re: /^(.+)のプレビューを見る$/, f: (l, m) => l.startsWith("zh") ? `预览 ${m[1]}` : l === "ko" ? `${m[1]} 미리보기` : `Preview ${m[1]}` },
  { re: /^カードを入手した！ CP \+(\d+)$/, f: (l, m) => l === "zh-TW" ? `獲得卡牌！CP +${m[1]}` : l === "zh-CN" ? `获得卡牌！CP +${m[1]}` : l === "ko" ? `카드 획득! CP +${m[1]}` : `Card obtained! CP +${m[1]}` },
  { re: /^(\d+)枚$/, f: (l, m) => l === "zh-TW" ? `${m[1]}張` : l === "zh-CN" ? `${m[1]}张` : l === "ko" ? `${m[1]}장` : `${m[1]} cards` },
  { re: /^(\d+)人$/, f: (l, m) => l.startsWith("zh") ? `${m[1]}人` : l === "ko" ? `${m[1]}명` : `${m[1]} people` },
  { re: /^(\d+)件$/, f: (l, m) => l.startsWith("zh") ? `${m[1]}件` : l === "ko" ? `${m[1]}건` : `${m[1]} items` },
  { re: /^(\d+)勝(\d+)敗$/, f: (l, m) => l === "zh-TW" ? `${m[1]}勝${m[2]}敗` : l === "zh-CN" ? `${m[1]}胜${m[2]}败` : l === "ko" ? `${m[1]}승 ${m[2]}패` : `${m[1]}W ${m[2]}L` },
  { re: /^あと(\d+)$/, f: (l, m) => l === "zh-TW" ? `還差${m[1]}` : l === "zh-CN" ? `还差${m[1]}` : l === "ko" ? `${m[1]} 남음` : `${m[1]} to go` },
  { re: /^まとめて受け取る（(\d+)件）$/, f: (l, m) => l === "zh-TW" ? `全部領取（${m[1]}件）` : l === "zh-CN" ? `全部领取（${m[1]}件）` : l === "ko" ? `모두 받기 (${m[1]}건)` : `Claim all (${m[1]})` },
  { re: /^レベルアップ！ Lv(\d+)$/, f: (l, m) => l === "zh-TW" ? `升級！Lv${m[1]}` : l === "zh-CN" ? `升级！Lv${m[1]}` : l === "ko" ? `레벨 업! Lv${m[1]}` : `Level up! Lv${m[1]}` },
  { re: /^タップで進む (\d+)\/(\d+)$/, f: (l, m) => `${t2(l, "tapNext")} ${m[1]}/${m[2]}` },
  { re: /^モンスター（(\d+)\/(\d+)）$/, f: (l, m) => `${t2(l, "monster")} (${m[1]}/${m[2]})` },
  { re: /^アイテム（(\d+)\/(\d+)）$/, f: (l, m) => `${t2(l, "item")} (${m[1]}/${m[2]})` },
  { re: /^プレゼントを受け取る（CP(\d+)）$/, f: (l, m) => l === "zh-TW" ? `領取禮物（CP${m[1]}）` : l === "zh-CN" ? `领取礼物（CP${m[1]}）` : l === "ko" ? `선물 받기 (CP${m[1]})` : `Claim present (CP${m[1]})` },
  { re: /^・ プレゼント CP(\d+)$/, f: (l, m) => l === "zh-TW" ? `・ 禮物 CP${m[1]}` : l === "zh-CN" ? `・ 礼物 CP${m[1]}` : l === "ko" ? `・ 선물 CP${m[1]}` : `・ Present CP${m[1]}` },
];
const YW3_EN: Record<string,string> = {"アチャー": "Sigh-Durr", "枕返し": "Flippit", "ぶようじん坊": "Pandle", "がらあきん坊": "Undy", "さきがけの助": "Tanbo", "ダラケ刀": "Cutta-nah", "ザンバラ刀": "Cutta-nah-nah", "ダララだんびら": "Slacka-slash", "かたづ家来": "Brushido", "アライ魔将": "Washogun", "獅子まる": "Lie-in", "万尾獅子": "Lie-in Heart", "おこ武者": "Hissfit", "くしゃ武者": "Zerberker", "なまなまはげ": "Brutle", "ちからモチ": "Mochismo", "やきモチ": "Minochi", "一瞬ボーイ": "Minimoto", "寝ブタ": "Slumberhog", "ねぶた": "Snortlehog", "ひつま武士": "Samureel", "ひまつ武士": "Time Keeler", "ダメジャー": "Goofball", "ダメジャナイン": "Slugger", "カブトさん": "Helmsman", "ゲンマ将軍": "Reuknight", "黄泉ゲンスイ": "Corptain", "おにぎり侍": "Slicenrice", "焼きおに斬り": "Flamurice", "あかなめ": "Tublappa", "総ナメ": "Lappinitup", "ガチン小僧": "El Gutso", "天下無僧": "Gutso Grande", "ニクヤ鬼": "BBQvil", "シラ切りスズメ": "Liarbird", "ベンケイ": "Benkei", "からくりベンケイ": "B3-NK1", "グラグライオン": "Quaken", "とどろき獅子": "Siro", "しょうブシ": "Chansin", "まさむね": "Sheen", "むらまさ": "Snee", "くさなぎ": "Gleam", "フユニャン": "Hovernyan", "妖怪ガッツK": "Moximous N", "妖怪ガッツF": "Moximous K", "いばる〜ん": "Hot Air", "やまと": "Sushiyama", "カブキ猿": "Kapunki", "クワノ武士": "Beetler", "クワガ大将": "Beetall", "オオクワノ神": "Cruncha", "マスクドニャーン": "Machonyan", "モモタロニャン": "Momonyan", "ニャン騎士": "Sir Nyansalot", "ブリー隊長": "Sgt. Burly", "ブリー元帥": "Bison Burly", "鬼食い": "Demuncher", "いのちとり": "Devourer", "ヒカリオロチ": "Illuminoct", "鬼蜘蛛": "Arachnevil", "ハンゾウ": "Shurikenny", "コタロウ": "Nunchucky", "椿姫": "Camellia", "さかさっ傘": "Brokenbrella", "化け草履": "Pittapatt", "パッカー": "Zip Unlock", "口すべらし": "Slippup", "ズルズルづる": "Snotsolong", "かぜカモ": "Duchoo", "つづかな僧": "D'wanna", "やめたい師": "N'more", "もうせん和尚": "Q'wit", "わすれん帽": "Wazzat", "メゾン・ドワスレ": "Houzzat", "ばか頭巾": "Dummkap", "そらミミズク": "Who-Me", "じごくミミズク": "Too-Much-To-Take", "ナンデナン": "Why Naant", "そーナンだー": "Naandhi", "のっぺら坊": "Faysoff", "ハナホ人": "Snottle", "ひじょうぐち": "Legsit", "まるナゲット": "Chicken Chukket", "ピントコーン": "Cornfused", "カラヤブリ": "Unshelltered", "わらえ姉": "Lafalotta", "青くちびる": "Blips", "ババァーン": "Tattlecast", "ドクロ婆": "Skranny", "モテモ天": "Cupistol", "モテマクール": "Casanuva", "モテヌス": "Casanono", "一旦ゴメン": "So-Sorree", "あやまり倒し": "Bowminos", "こえんら": "Smogling", "えんらえんら": "Smogmella", "でんぱく小僧": "Signibble", "でんじん": "Signiton", "おでんじん": "Master Oden", "ガシャどくろ": "Gutsy Bones", "虫歯伯爵": "Count Cavity", "決めて魔王": "Decidevible", "女郎蜘蛛": "Arachnia", "オリジン": "Oridjinn", "アーダコンダ": "Snidewinder", "ツチノコパンダ": "Pandanoko", "りゅーくん": "Draggie","ジバニャンK": "King Jibanyan","弁財天": "Benzaiten","大黒天": "Daikokuten","毘沙門天": "Bishamonten","コロンブス": "Columbakat","エジソン": "T. Energison","ブルジョワG": "Flash T. Cash","しゅらコマ": "Komashura","花さか爺": "Elder Bloom","あしゅら": "Asura","ヒーローニャン": "Supernyan","デバミ": "Molar Petite","一旦ソーリー": "My-Baaad","ヨドム": "Sunk'nsoul","ゴージャス大使": "Gorgeous Amb.","パンドラ": "Pandora","ニャステト": "Bastnetnyan","先代閻魔大王": "Ancient Enma","覚醒エンマ": "Enma Awk.","KJ": "KJ","太陽神エンマ": "Solar Enma","時空神エンマ": "Infinite Enma","暗黒神エンマ": "Umbral Enma","エルドラゴーン": "El Dorago","日ノ鳥": "The Hinix"}; // nda-yw3-700-v1 英語名は別言語表示のみ
const YW3_EN2: Record<string,string> = {"はつでんしん": "Statiking", "U.S.O.": "Failian", "アペリカン": "Apelican", "フウ2": "Fuu 2", "スットン卿": "Lord Shrillington", "家ーイ": "House Partay", "レインボーン": "Skulleidoscope", "ペラペライオン": "Lionguist", "まぼ老師": "Illoo", "かげ老師": "Elloo", "ほう老師": "Alloo", "さとりちゃん": "Espy", "よつめ": "Infor", "うんがい鏡": "Mirapo", "うんがい三面鏡": "Miradox", "ヤミ鏡": "Mircle", "セバスチャン": "Verygoodsir", "せいでん鬼": "Statikid", "なぞトキ": "Professor Plumage", "紙かくし": "Throne Wiper", "ヒマ神": "Imagenius", "ミス・テリー": "Miss Teri", "ニャン魔女": "Maginyan", "オトナカイ": "Squandeer", "天狗": "Tengu", "ほむら天狗": "Flengu", "犬神": "Frostail", "ぬえ": "Chymera", "風魔猿": "Kingmera", "鬼ガマ": "Toadal Demon", "バニー・ミント": "Agent Spect-hare", "スノーラビィ": "Snow Spect-hare", "マイッカー": "Oh Wheel", "だるだるま": "Dulluma", "だるまっちょ": "Darumacho", "ゴリだるま": "Goruma", "うらや飯": "Wotchagot", "プライ丼": "Pride Shrimp", "迷い車": "No-Go Kart", "だっせんしゃ": "Mistank", "ドキ土器": "Terrorpotta", "怒気ドキ土器": "Blownhistoppa", "ムリカベ": "Noway", "むりだ城": "Impass", "シロカベ": "Walldin", "ゴクドー": "Badude", "アニ鬼": "Bruff", "ブルックりん": "Roughgraff", "あまん汁": "Chilled Cowcao", "ギュウ汁": "Stircrazy Stu", "ポン骨": "Nummskull", "リボーン": "Skillskull", "ヨロイさん": "Armsman", "モノマネキン": "Mimikin", "オーバーガー": "Oh Bah Gah!", "魔ウンテン": "Speedemountain", "トオセンボン": "Blowkade", "くろがねセンボン": "Ledballoon", "すもうどん": "Sumodon", "横綱うどん": "Yokozudon", "あっそう山": "Whateverest", "あそっ火山": "Whatuption", "モレゾウ": "Fidgephant", "プルファント": "Touphant", "ガマンモス": "Enduriphant", "雷蔵": "Zappary", "ヒライ神": "Frazzel", "あっけら艦": "Shipshape Sailor", "シレイ艦": "Admirable Admiral", "あせっか鬼": "Swelton", "シングコング": "Sing Kong", "カメッパ": "Slippy", "おくらいり": "Repossessor", "カクさん": "Mr. Blockhead", "ふじのやま": "Mad Mountain", "さくらのじま": "Lava Lord", "ドウカク": "Castelius III", "ギンカク": "Castelius II", "キンカク": "Castelius I", "プラチナカク": "Castelius Max", "イヌニャン": "Inunyan", "武者かぶと": "Mushakabuto", "かぶと無双": "Kabuto Musou", "オオツノノ神": "Ootsuno no Kami", "キンタロニャン": "Kintaronyan", "ステーキング": "Steaking", "ロボニャンF型": "Robonyan F", "ロボニャンUSA": "Showbonyan", "だいだらぼっち": "Daidarabocchi", "うみぼうず": "Swosh", "大ガマ": "Toadal Dude", "大やもり": "Uber Geeko", "赤鬼": "Gargaros", "青鬼": "Ogralus", "黒鬼": "Orcanos", "ザ・シャーク": "Jawsome Kid", "エル・シャクレロ": "El Sharkador", "スカイシャリマン": "Silver Lining", "びきゃく": "Leggly", "ピヨピヨコ": "Twirly Pie"}; // nda-yw3-200-v1
const YW3_EN3: Record<string,string> = {"ほっとけーキ": "Petty-Cake", "いきあたりバッタ": "Hoppy-go-Lucky", "しゃれこ婦人": "Dazzabel", "カラカラさん": "Rattelle", "ほね美人": "Skelebella", "セミまる": "Cadin", "カゲまる": "Cadable", "ヒグラシまる": "Singcada", "こてんパン": "Buttered Blue", "大化ケット": "Punching Baguette", "ガリ王子": "Chilhuahua", "アンビリバ坊": "Unbelievaboy!", "バッド坊や": "Unbearaboy!", "激辛ボーイ": "Inflammaboy!", "つらがわり": "Jumbelina", "コンたん": "Krystal Fox", "わかランナー": "Runsure", "寝コロンブス": "Kittylumbus", "デモネード": "Zest-a-Minute", "バク": "Baku", "ハク": "Whapir", "おバク様": "Bakulia", "江戸っ子パンダ": "Panja Pupil", "大江戸忍者パンダ": "Panja Pro", "カンペちゃん": "Cue-Tee", "無茶ぶりっ子": "Demandi", "たびガッパ": "Appak", "なみガッパ": "Supyo", "Bジバニャン": "Jibanyan B", "ジバニャンS": "Jibanyan S", "ジバニャン劉備": "Jibanyan Liu Bei", "アカマル": "Rudy", "トゲニャン": "Thornyan", "ワルニャン": "Baddinyan", "Bコマさん": "Komasan B", "コマさんS": "Komasan S", "コマさん孫策": "Komasan Sun Ce", "ジバコマ": "Jibakoma", "とらじろう": "Komiger", "コマじろうS": "Komajiro S", "雨女": "Drizzelda", "ばくそく": "Nekidspeed", "ナンスカンク": "Stinkeye", "おきラクーン": "Slackoon", "おとなブル": "Puppiccino", "たまのこし": "Ballin", "キュン太郎": "Shmoopie", "ズキュキュン太": "Pinkipoo", "裏キュン太": "Pookivil", "ケマモン": "Harry Barry", "ワンダーニャン": "Wondernyan", "ジェットニャン": "Jetnyan", "サルニャン": "Chimpanyan", "トムニャン": "Tomnyan", "KKブラザーズ": "Koma Knomads", "ゆきおんな": "Frostina", "百鬼姫": "Damona", "メロンニャン": "Melonyan", "ミカンニャン": "Oranyan", "キウイニャン": "Kiwinyan", "ブドウニャン": "Grapenyan", "イチゴニャン": "Strawbnyan", "スイカニャン": "Watermelnyan", "ルビーニャン": "Rubinyan", "ロボガッパ": "Robokapp", "ロボコマ": "Robokoma", "セーラーニャン": "Sailornyan", "レッドJ": "Rubeus J", "マイティードッグ": "Hardy Hound", "かまいたち": "Whirlweasel", "チョコボニャン": "Chocobonyan", "モーグリニャン": "Mooglenyan", "ぷにニャン": "Wobblenyan", "ぷにコマ": "Wibblekoma", "スシジバ": "Sushinyan", "天コマ": "Tempurasan", "河童": "Faux Kappa", "水虎": "Tigappa", "マスターニャーダ": "Master Nyada", "烏天狗": "Tenguriginal", "カルラ": "Tengulightened", "モ作": "Bumblejack", "ハーモリー": "In-Tune", "うらやましろう": "Wantston", "つまみぐいのすけ": "Grubsnitch", "ワカメ☆スター": "Kelpacabana", "モズク先生": "Seaweed Sensei", "くいい爺": "Hungorge", "こめ爺": "Grainpa", "ハングリーG": "Supersize G.", "キズナメコ": "Tongus", "キズナース": "Nurse Tongus", "砂夫": "Sandmeh", "大山砂夫": "Mr. Sandmeh", "風呂ずきん": "Lil Blue Bathing Hood", "ふろーラル": "Bubble Beth", "アフロ13": "Afronaut", "テンテコ米": "Cereal Spiller", "あしたガール": "Tomorrow Gal", "どっちつかず": "Swaycorn", "ポチッ": "Push Pup", "ウキウキビ": "Happycane", "トキメキビ": "Starrycane", "びんボーイ": "Lodo", "お金ナイダー": "Supoor Hero", "らくてん童": "Chippa", "ざしきわらし": "Gnomey", "ざしきわら神": "High Gnomey", "ぜっこう蝶": "Enerfly", "ゼッコウ蝶": "Enefly", "サイコウ蝶": "Betterfly", "アゲアゲハ": "Peppillon", "くだん": "Predictabull", "大くだん": "Smashibull", "どんちゃん": "Don Chan", "晴れ男": "Ray O'Light", "サンタク老師": "Ol' Saint Trick", "ふくろじじい": "Ol' Fortune", "カンガエルー": "Ponderoo", "はなしカミ": "Tongue-Twister", "サンデーパパ": "Lazy Sundae", "ガッテンマイヤー": "Got It Maid", "エコロ爺": "Greengramps", "イーセンイッテル": "Right Brothers", "カントリーバァバ": "Tattlecakes", "ホノボーノ": "Happierre", "ヒョウヘンヌ": "Reversa", "ヒョウヘンナ": "Reversette", "キジニャン": "Pheasanyan", "ハッピィさん": "Fundango", "歯磨貴婦人": "Pearly White", "ロボG": "Robogramps", "さいの目入道": "Rollen", "ゾロ目大明神": "Dubbles", "から傘魔人": "Scarasol", "ウラシマニャン": "Odysseynyan", "いたれりつくせり": "Ghostess", "雷オトン": "Papa Bolt", "絶オジイ": "Uncle Infinite", "聖オカン": "Mama Aura", "心オバア": "Auntie Heart", "麒麟": "Kyryn", "イッカク": "Unikirin", "スピーディーW": "Double Time", "カンフーマッハ": "Sonic Bam", "やるせナス": "Neggplant", "チクリ魔": "Snitchin", "ちらかし家来": "Messyrai", "みちび鬼": "Leadoni", "えこひい鬼": "Mynimo", "かたのり小僧": "Ake", "かたのり親方": "Payn", "ぎっくり男": "Agon", "草くいおとこ": "Herbiboy", "肉くいおとこ": "Carniboy", "TETSUYA": "Wydeawake", "KANTETSU": "Allnyta", "つぶや木": "Treeter", "ツリート": "Retreeter", "ネガティブーン": "Negatibuzz", "ジャネガブーン": "Moskevil", "かゆかゆ": "Scritchy", "ジミー": "Dimmy", "カゲロー": "Blandon", "カイム": "Nul", "カリカリベーコン": "Salty Bacon", "ぎしんあん鬼": "Suspicioni", "ガ鬼": "Tantroni", "あまのじゃく": "Contrarioni", "ジンギスギスカン": "Grumpus Khan", "チンギスギスハン": "Groupus Khan", "トジコウモリ": "Abodabat", "ヤドコウモリ": "Belfree", "かりパックン": "Yoink", "泥ボックン": "Gimme", "ギーくん": "Indexter", "ハッキング": "Hack King", "りもこんかくし": "Count Zapaway", "ジコチュウ": "Tyrat", "ネクラマテング": "Tengloom", "ヨミテング": "Nird", "カッパー": "Lil Kappa", "ダリス": "Horizontail", "ミツマタノヅチ": "Slimamander", "魔ガサス": "Negasus", "ウ魔": "Neighfarious"}; // nda-yw3-300-v1
export function translateUiText(lang: LangCode, text: string): string {
  if (lang === "ja" || !text) return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  const lead = text.slice(0, text.indexOf(trimmed));
  const trail = text.slice(text.indexOf(trimmed) + trimmed.length);
  const yw3en = YW3_EN[trimmed] || YW3_EN2[trimmed] || YW3_EN3[trimmed]; if (yw3en) return lead + yw3en + trail; // nda-yw3-100-v1
  const hit = phraseFor(lang, trimmed);
  if (hit) return lead + hit + trail;
  for (const { re, f } of PATTERNS) {
    const m = trimmed.match(re);
    if (m) return lead + f(lang, m) + trail;
  }
  return text;
}
// DOM配線: 表示中のテキスト/placeholder/aria-label/titleだけを
// 辞書で置換する。入力値・contentEditable・data-no-i18n配下は触らない。
let i18nInstalled = false;
export function installI18nDom(): void {
  if (i18nInstalled || typeof document === "undefined") return;
  i18nInstalled = true;
  const originals = new WeakMap<Text, string>();
  const applied = new WeakMap<Text, string>();
  const attrOriginals = new WeakMap<Element, Record<string, string>>();
  const attrApplied = new WeakMap<Element, Record<string, string>>();
  let applying = false;
  const skipEl = (el: Element | null): boolean => {
    for (let n: Element | null = el; n; n = n.parentElement) {
      const tag = n.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "RT" || tag === "RP") return true;
      if (n.hasAttribute("data-no-i18n")) return true;
      if ((n as HTMLElement).isContentEditable) return true;
    }
    return false;
  };
  const applyText = (node: Text, lang: LangCode) => {
    if (skipEl(node.parentElement)) return;
    const cur = node.nodeValue ?? "";
    let orig = originals.get(node);
    if (orig === undefined || (cur !== orig && cur !== applied.get(node))) {
      // Reactが新しい日本語を書いたらそれを原文として覚え直す。
      // 自分が書いた翻訳文（applied）は原文にしない（jaへ戻す時に
      // 中国語等を原文と誤認して戻らなくなるため）。
      if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(cur)) { orig = cur; originals.set(node, cur); }
      else if (orig === undefined) return;
    }
    const next = lang === "ja" ? orig : translateUiText(lang, orig);
    applied.set(node, next);
    if (next !== cur) node.nodeValue = next;
  };
  const applyAttrs = (el: Element, lang: LangCode) => {
    if (skipEl(el)) return;
    for (const attr of ["placeholder", "aria-label", "title"]) {
      const cur = el.getAttribute(attr);
      if (!cur) continue;
      let rec = attrOriginals.get(el);
      if (!rec) { rec = {}; attrOriginals.set(el, rec); }
      let arec = attrApplied.get(el);
      if (!arec) { arec = {}; attrApplied.set(el, arec); }
      if (rec[attr] === undefined || (cur !== rec[attr] && cur !== arec[attr])) {
        if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(cur)) rec[attr] = cur;
        else if (rec[attr] === undefined) continue;
      }
      const next = lang === "ja" ? rec[attr] : translateUiText(lang, rec[attr]);
      arec[attr] = next;
      if (next !== cur) el.setAttribute(attr, next);
    }
  };
  const applyTree = (root: Node, lang: LangCode) => {
    if (root.nodeType === Node.TEXT_NODE) { applyText(root as Text, lang); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n: Node | null = walker.currentNode;
    while (n) {
      if (n.nodeType === Node.TEXT_NODE) applyText(n as Text, lang);
      else if (n.nodeType === Node.ELEMENT_NODE) applyAttrs(n as Element, lang);
      n = walker.nextNode();
    }
  };
  const runAll = () => {
    if (applying || !document.body) return;
    applying = true;
    try { applyTree(document.body, getLanguage()); } finally { applying = false; }
  };
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    queueMicrotask(() => { queued = false; runAll(); });
  };
  const start = () => {
    runAll();
    const mo = new MutationObserver((muts) => {
      if (applying) return;
      const lang = getLanguage();
      if (lang === "ja") return;
      applying = true;
      try {
        for (const m of muts) {
          if (m.type === "characterData") applyText(m.target as Text, lang);
          else if (m.type === "attributes") applyAttrs(m.target as Element, lang);
          else m.addedNodes.forEach((n) => applyTree(n, lang));
        }
      } finally { applying = false; }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] });
    window.addEventListener("nda-language", queue);
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start, { once: true });
}

