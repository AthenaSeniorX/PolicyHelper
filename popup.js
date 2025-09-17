const translations = { 
  English: {
    scanPage: "Scan the Page",
    manualEntry: "Manual Entry",
    simplify: "Simplify",
    back: "← Back",
    mainDescription: "Instantly simplify data-handling declarations like membership agreements, privacy policies, terms of use, and cookie notices. Translate from one language to another at the same time.",
    manualDescription: "If data-handling text could not be detected automatically or manually, please copy and paste the text here:",
    subtitle: "Your AI-Based Simplifier to Take Control of Your Data Privacy",
    placeholder: "Paste the text here...",
    userGuideText: `PolicyHelper helps you make better decisions about your data security by simplifying the long data-handling declarations you normally skip reading. It uses cutting-edge NLP and Generative AI technologies, combined with human behaviour science, to eliminate psychological barriers and improve readability. Its primary feature is to automatically detect long data processing statements (cookies, terms of use, privacy policies, etc.) prepared for you on platforms. Once detected, the extension sends you a notification, and when you open it, you are presented with the simplified version of the text. If the automatic detection fails, you can manually trigger a scan by pressing "Scan the Page" on the main page. If still not found, don't worry! Simply click on "Manual Entry", paste the long text, and submit it. After a short wait, you will receive the simplified version. Special care is taken to ensure critical data-handling details remain in the simplified versions. As this software is in prototype phase, occasional bugs may occur. In such cases, please use the feedback form provided to report issues. Your feedback directly contributes to the continuous improvement of PolicyHelper. Thank you for your contributions and trust in your data security journey!`,
    warningText: "Please paste some text first.",
    promptInitial: `You are a legal document simplifier. The text provided may be a privacy policy, terms of use, membership agreement, data-handling declaration, or any other legal document related to how users interact with a digital platform. Even if only part of the document contains information about personal data, privacy, cookies, GDPR, or user data rights, you must simplify the *entire text* for easy reading. Your output should be written in British English and should reduce the word count by at least 50%. Structure the result under clear headings like: "User Responsibilities", "Content Policy", "Fees", "Data Sharing", "Key Risks for Your Data", etc. Always include a section titled: **"Key Risks for Your Data"**. If risks exist, explain them clearly. If no clear risks are found, write: *"According to GDPR and CCPA, there are no specific risks for your data in this section."* ⚠️ Do **not** skip simplification even if only a small part of the text is about data processing. ⚠️ Only reply with: *"Sorry, this is not a data-handling declaration or it does not contain information about your data."* ...if the text **does not include any references** to data, privacy, cookies, terms of use, agreement, GDPR, or user rights at all. The language of the simplified text must be British English.`,
    loadingText: "🧠⌛ Simplifying...",
    simplifySuccess: "✅ Congratulations! You have simplified a data processing / terms text and are the full decision maker regarding your internet security. Most people skip this - but you did not.",
    loadingText_Scan: "A data processing text was found. Need a quick version? We are now simplifying it for you and translating it into your language..",
    myProgress: "My Progress",
    allLevels: "All Levels",
    site: "Site",
    link: "Visit",
    levels: [
      "Rookie Reviewer",         // Level 1
      "Cookie Crumbler",         // Level 2
      "Privacy Scout",           // Level 3
      "Data Guardian",           // Level 4
      "Consent Commander",       // Level 5
      "Policy Whisperer",        // Level 6
      "Compliance Ninja",        // Level 7
      "Regulation Architect",    // Level 8
      "Security Strategist",     // Level 9
      "Data Sovereign 👑"        // Level 10
    ],
    level: "Level",
    feedbackPrompt: "How did you find this simplification?",
    optionalReason: "Please briefly explain why you gave this score (optional)",
    requiredReason: "Please briefly explain why you gave this score (required)",
    submit: "Submit",
    feedbackSuccess: "Thank you. You have successfully completed this simplification.",
    errMsg1: "Please select a rating.",
    errMsg2: "Please explain why you gave a low rating.",
    feedbackFailMessage: "We're sorry, we will continue working to improve.",
    autoDetection: "Auto-Detection",
    trustpilotLoading: "Loading Trustpilot rating...",
    trustpilotSeeOn: "See on Trustpilot"
  },
  Français: {
    scanPage: "Analyser la page",
    manualEntry: "Saisie manuelle",
    simplify: "Simplifier",
    back: "← Retour",
    mainDescription: "Simplifiez instantanément les déclarations de gestion des données telles que les accords d'adhésion, les politiques de confidentialité, les conditions d'utilisation et les avis relatifs aux cookies. Übersetzen Sie auch von einer Sprache in eine andere. Traduisez également d'une langue à une autre.",
    manualDescription: "Si le texte de gestion des données n'a pas pu être détecté automatiquement ou manuellement, veuillez le copier et le coller ici :",
    subtitle: "Votre simplificateur basé sur l'IA pour contrôler la confidentialité des données",
    placeholder: "Collez le texte ici...",
    userGuideText: `PolicyHelper vous aide à prendre des décisions plus éclairées concernant la sécurité de vos données en simplifiant les longues déclarations de traitement des données que vous évitez normalement de lire. Cette technologie, qui utilise les dernières avancées en NLP et en Intelligence Artificielle Générative, vise également à améliorer la lisibilité en éliminant les barrières psychologiques basées sur le comportement humain. Sa principale fonctionnalité est de détecter automatiquement les longues déclarations de traitement des données (cookies, conditions d'utilisation, politiques de confidentialité, etc.) préparées pour vous sur les plateformes. Une fois détecté, l'extension vous envoie une notification, et lorsque vous l'ouvrez, vous découvrez la version simplifiée du texte. En cas d'échec de la détection automatique, vous pouvez appuyer sur le bouton "Analyser la page" depuis la page principale pour relancer une recherche. Si le texte n'est toujours pas trouvé, pas de panique ! Vous pouvez cliquer sur "Saisie manuelle" et coller manuellement le texte. Après un court moment, vous recevrez une version simplifiée. Une attention particulière est portée pour s'assurer que les détails critiques concernant le traitement des données restent présents dans les versions simplifiées. Ce logiciel, actuellement en phase de prototype, peut contenir quelques bogues. Veuillez utiliser le formulaire de retour pour signaler tout problème. Votre retour est précieux pour l'amélioration continue de PolicyHelper. Merci pour votre contribution et votre confiance dans la sécurisation de vos données !`,
    warningText: "Veuillez d'abord coller du texte.",
    promptInitial: `Vous êtes un simplificateur de documents juridiques. Le texte fourni peut être une politique de confidentialité, des conditions d’utilisation, un contrat d’adhésion, une déclaration de traitement des données ou tout autre document juridique lié à l’interaction des utilisateurs avec une plateforme numérique. Même si seule une partie du document contient des informations sur les données personnelles, la vie privée, les cookies, le RGPD ou les droits des utilisateurs, vous devez simplifier l'intégralité du texte pour le rendre plus facile à comprendre. Votre réponse doit être rédigée en anglais britannique et réduire le nombre total de mots d’au moins 50 %. Organisez la sortie sous des titres clairs comme : « Responsabilités de l’utilisateur », « Politique de contenu », « Tarifs », « Partage des données », « Risques principaux pour vos données », etc. Incluez toujours une section intitulée « Risques principaux pour vos données ». S’il existe des risques, expliquez-les clairement. S’il n’y a pas de risques clairs, écrivez : « Selon le RGPD et le CCPA, il n’existe aucun risque spécifique pour vos données dans cette section. » ⚠️ Ne sautez pas la simplification, même si seule une petite partie du texte concerne le traitement des données. ⚠️ Ne répondez avec : « Désolé, ce n’est pas une déclaration sur le traitement des données ou elle ne contient pas d’informations concernant vos données. » …que si le texte ne contient aucune mention de données, vie privée, cookies, RGPD, conditions d’utilisation, accords ou droits des utilisateurs. La langue du texte simplifié doit être le français. `,
    loadingText: "🧠⌛ Simplification en cours...",
    simplifySuccess : "« ✅ Félicitations! Vous avez simplifié un texte de traitement de données/conditions et êtes le seul décideur concernant votre sécurité Internet. La plupart des gens ignorent cette étape, mais pas vous.»",
    loadingText_Scan: "Un texte de traitement de données a été trouvé. Besoin d'une version rapide ? Nous le simplifions et le traduisons dans votre langue..",
    myProgress: "Mes progrès",
    allLevels: "Tous les niveaux",
    site: "Site",
    link: "Visiter",
    levels: [
      "Évaluateur Novice",         // Level 1 - Rookie Reviewer
      "Chasseur de Cookies",       // Level 2 - Cookie Crumbler
      "Éclaireur de la Vie Privée",// Level 3 - Privacy Scout
      "Gardien des Données",       // Level 4 - Data Guardian
      "Commandant du Consentement",// Level 5 - Consent Commander
      "Chuchoteur de Politiques",  // Level 6 - Policy Whisperer
      "Ninja de la Conformité",    // Level 7 - Compliance Ninja
      "Architecte Réglementaire",  // Level 8 - Regulation Architect
      "Stratège en Sécurité",      // Level 9 - Security Strategist
      "Souverain des Données 👑"    // Level 10 - Data Sovereign
    ],
    level: "Niveau",
    feedbackPrompt: "Comment avez-vous trouvé cette simplification ?",
    optionalReason: "Veuillez expliquer brièvement pourquoi vous avez donné cette note (facultatif)",
    requiredReason: "Veuillez expliquer brièvement pourquoi vous avez donné cette note (obligatoire)",
    submit: "Soumettre",
    feedbackSuccess: "Merci. Vous avez terminé cette simplification avec succès.",
    errMsg1 : "« Veuillez sélectionner une note. »",
    errMsg2 : "« Veuillez expliquer pourquoi vous avez donné une note basse. »",
    feedbackFailMessage: "Nous sommes désolés, nous continuerons à travailler pour nous améliorer.",
    autoDetection: "Détection Auto",
    trustpilotLoading: "Chargement de la note Trustpilot...",
    trustpilotSeeOn: "Voir sur Trustpilot"
  },
  Deutsch: {
    scanPage: "Seite scannen",
    manualEntry: "Manuelle Eingabe",
    simplify: "Vereinfachen",
    back: "← Zurück",
    mainDescription: "Vereinfachen Sie sofort Datenverarbeitungserklärungen wie Mitgliedschaftsvereinbarungen, Datenschutzrichtlinien, Nutzungsbedingungen und Cookie-Hinweise.",
    manualDescription: "Wenn der Datentext nicht automatisch oder manuell erkannt werden konnte, kopieren und fügen Sie ihn bitte hier ein:",
    subtitle: "Ihr KI-basierter Vereinfacher zur Kontrolle des Datenschutzes",
    placeholder: "Fügen Sie den Text hier ein...",
    userGuideText: `PolicyHelper hilft Ihnen, bessere Entscheidungen über Ihre Datensicherheit zu treffen, indem lange Datenschutzerklärungen vereinfacht werden, die Sie normalerweise nicht lesen würden. Diese Technologie nutzt modernste NLP- und Generative-AI-Technologien sowie Erkenntnisse der Verhaltensforschung, um psychologische Barrieren zu beseitigen und die Lesbarkeit zu verbessern. Die Hauptfunktion besteht darin, lange Datenverarbeitungserklärungen (Cookies, Nutzungsbedingungen, Datenschutzrichtlinien usw.) automatisch auf Plattformen zu erkennen. Nach der Erkennung erhalten Sie eine Benachrichtigung über die Erweiterung, und beim Öffnen wird Ihnen die vereinfachte Version des Textes präsentiert. Falls die automatische Erkennung fehlschlägt, können Sie auf der Hauptseite auf "Seite scannen" klicken, um eine erneute Suche zu starten. Sollte der Text weiterhin nicht gefunden werden, keine Sorge! Sie sehen ihn ja selbst. Klicken Sie einfach auf "Manuelle Eingabe", fügen Sie den Text ein und senden Sie ihn ab. Nach kurzer Zeit erhalten Sie die vereinfachte Version. Besondere Sorgfalt wird darauf gelegt, dass wichtige Details zur Datenverarbeitung auch in den vereinfachten Texten enthalten bleiben. Da sich diese Software noch im Prototyp-Stadium befindet, können gelegentlich Fehler auftreten. Bitte melden Sie solche Fälle über das bereitgestellte Feedback-Formular. Ihr Feedback trägt wesentlich zur kontinuierlichen Verbesserung von PolicyHelper bei. Vielen Dank für Ihre Unterstützung und Ihr Vertrauen in unsere Lösung für Datensicherheit!`,
    warningText: "Bitte fügen Sie zuerst einen Text ein.",
    promptInitial: `Du bist ein Vereinfacher für juristische Dokumente. Der bereitgestellte Text kann eine Datenschutzrichtlinie, Nutzungsbedingungen, Mitgliedschaftsvereinbarung, Datenverarbeitungs-Erklärung oder ein anderes juristisches Dokument sein, das sich auf die Interaktion von Nutzern mit einer digitalen Plattform bezieht. Auch wenn nur ein Teil des Dokuments Informationen über personenbezogene Daten, Datenschutz, Cookies, die DSGVO oder Benutzerrechte enthält, musst du den gesamten Text zur leichteren Verständlichkeit vereinfachen. Deine Antwort soll in britischem Englisch verfasst sein und die Wortanzahl um mindestens 50 % reduzieren. Gliedere das Ergebnis unter klaren Überschriften wie: „Verantwortlichkeiten der Nutzer“, „Inhaltsrichtlinie“, „Gebühren“, „Datenweitergabe“, „Wesentliche Risiken für deine Daten“ usw. Füge immer einen Abschnitt mit dem Titel „Wesentliche Risiken für deine Daten“ hinzu. Wenn Risiken bestehen, erkläre sie klar. Wenn keine Risiken ersichtlich sind, schreibe: „Nach DSGVO und CCPA bestehen in diesem Abschnitt keine spezifischen Risiken für deine Daten.“ ⚠️ Vereinfache den Text auf jeden Fall, auch wenn nur ein kleiner Teil sich mit der Datenverarbeitung beschäftigt. ⚠️ Antworte nur mit: „Entschuldigung, dies ist keine Erklärung zur Datenverarbeitung oder enthält keine Informationen über deine Daten.“ …wenn der Text keinerlei Hinweise auf Daten, Datenschutz, Cookies, DSGVO, Nutzungsbedingungen, Vereinbarungen oder Benutzerrechte enthält. Die Sprache des vereinfachten Textes muss Deutsch sein.`,
    loadingText: "🧠⌛ Vereinfachung läuft...",
    simplifySuccess: "✅ Herzlichen Glückwunsch! Sie haben einen Text zur Datenverarbeitung/Begriffen vereinfacht und sind nun alleiniger Entscheidungsträger für Ihre Internetsicherheit. Die meisten Leute überspringen dies – aber Sie haben das nicht getan.",
    loadingText_Scan: "Es wurde ein Datenverarbeitungstext gefunden. Benötigen Sie eine Schnellversion? Wir vereinfachen ihn nun für Sie und übersetzen ihn in Ihre Sprache..",
    myProgress: "Mein Fortschritt",
    allLevels: "Alle Stufen",
    site: "Seite",
    link: "Besuchen",
    levels: [
      "Anfänger-Rezensent",        // Level 1 - Rookie Reviewer
      "Cookie-Zertrümmerer",       // Level 2 - Cookie Crumbler
      "Datenschutz-Scout",         // Level 3 - Privacy Scout
      "Datenwächter",              // Level 4 - Data Guardian
      "Einwilligungskommandant",   // Level 5 - Consent Commander
      "Policy-Flüsterer",          // Level 6 - Policy Whisperer
      "Compliance-Ninja",          // Level 7 - Compliance Ninja
      "Regelwerksarchitekt",       // Level 8 - Regulation Architect
      "Sicherheitsstratege",       // Level 9 - Security Strategist
      "Daten-Souverän 👑"           // Level 10 - Data Sovereign
    ],
    level: "Ebene",
    feedbackPrompt: "Wie fanden Sie diese Vereinfachung?",
    optionalReason: "Bitte erklären Sie kurz, warum Sie diese Bewertung gegeben haben (optional)",
    requiredReason: "Bitte erklären Sie kurz, warum Sie diese Bewertung gegeben haben (erforderlich)",
    submit: "Absenden",
    feedbackSuccess: "Vielen Dank. Sie haben diese Vereinfachung erfolgreich abgeschlossen.",
    errMsg1: "Bitte wählen Sie eine Bewertung.",
    errMsg2: "Bitte erläutern Sie, warum Sie eine niedrige Bewertung abgegeben haben.",
    feedbackFailMessage: "Es tut uns leid, wir werden weiter daran arbeiten, uns zu verbessern.",
    autoDetection: "Automatische Erkennung",
    trustpilotLoading: "Trustpilot-Bewertung wird geladen...",
    trustpilotSeeOn: "Auf Trustpilot ansehen"
  },
  Türkçe: {
    scanPage: "Sayfayı Tara",
    manualEntry: "Manuel Giriş",
    simplify: "Basitleştir",
    back: "← Geri",
    mainDescription: "Üyelik sözleşmeleri, gizlilik politikaları, kullanım koşulları ve çerez bildirimleri gibi veri işleme bildirimlerini anında basitleştirin. Ek olarak bir dilden başka bir dile çevirin.",
    manualDescription: "Veri işleme metni otomatik veya manuel olarak algılanamadıysa, lütfen buraya kopyalayıp yapıştırın:",
    subtitle: "Verilerinizin Gizliliğini Kontrolünüz Altına Almak İçin Yapay Zeka Tabanlı Basitleştiriciniz",
    placeholder: "Metni buraya yapıştırın...",
    userGuideText: `PolicyHelper, veri güvenliğiniz adına çok daha rahat kararlar alabilmeniz için, verilerinizi işlediğini açıkça beyan eden ancak okumaktan kaçındığınız tüm metinleri, tüm psikolojik sınırları ortadan kaldırarak okuyabilmenizi ve platformlar hakkında karar verebilmenizi sağlar. Son model NLP ve Generative AI'lardan yararlanan bu teknoloji, aynı zamanda kullanıcı davranışı bilimine dayanarak tüm insani faktörleri ortadan kaldırıp okunabilirliği arttırmayı amaçlar. Aracın birincil özelliği, platformlarda sizler için hazırlanmış uzun veri işleme beyanlarını (üyelik sözleşmeleri, çerezler) otomatik olarak tespit etmesidir. Bu tespitin ardından size uzantı üzerinden bir uyarı gönderilir ve uzantıyı açtığınızda metnin sadeleştirilmiş versiyonuyla karşılaşırsınız. Bu metinlerin bulunamaması veya tespit edilememesi durumunda, ana sayfadan "Sayfayı Tara" butonuna basabilir ve yeniden aranmasını sağlayabilirsiniz. Yine bulunamaması durumunda endişelenmeyin, siz metni gördüğünüz sürece iş bitmiştir! Bu durumda "Manuel Giriş" butonuna tıklayıp metni yapıştırarak sadeleştirebilirsiniz. Veri işleme detaylarının sadeleştirilmiş metinlerde bulunmasına ekstra özen gösterilmektedir. Yazılımın geliştirmeleri, kullanıcı geri bildirimleri ve hukuk uzmanları ile yapılan düzenli testler sayesinde gerçekleştirilmektedir. Prototip aşamasında olduğumuz için hatalar oluşabilir. Lütfen karşılaştığınız problemleri geri bildirim formu üzerinden bize bildiriniz. Veri güvenliğinizi artırmak için buradayız. Katkılarınız için teşekkür ederiz.`,
    warningText: "Lütfen önce bir metin yapıştırın.",
    promptInitial: `Sen bir hukuk belgesi sadeleştiricisisin. Sağlanan metin bir gizlilik politikası, kullanım şartları, üyelik sözleşmesi, veri işleme bildirimi veya kullanıcıların bir dijital platformla nasıl etkileşime geçtiğiyle ilgili başka bir hukuki metin olabilir. Metnin yalnızca bir kısmı bile kişisel veriler, gizlilik, çerezler, GDPR veya kullanıcı veri haklarıyla ilgili bilgiler içeriyorsa, tüm metni sadeleştirmelisin. Çıktın Britanya İngilizcesi ile yazılmalı ve toplam kelime sayısını en az %50 oranında azaltmalıdır. Sonucu şu gibi net başlıklar altında yapılandır: "Kullanıcı Sorumlulukları", "İçerik Politikası", "Ücretler", "Veri Paylaşımı", "Verileriniz İçin Temel Riskler" vb. Her zaman şu başlığı içeren bir bölüm ekle: "Verileriniz İçin Temel Riskler" Eğer riskler varsa, bunları açıkça açıklamalısın. Eğer belirli riskler bulunmazsa, şunu yaz: "GDPR ve CCPA'ya göre, bu bölümde verileriniz için belirli bir risk bulunmamaktadır." ⚠️ Veri işleme yalnızca küçük bir kısımda geçiyor olsa bile, metni sadeleştirmeyi atlama. ⚠️ Sadece şu durumda şu yanıtı ver: "Üzgünüz, bu bir veri işleme bildirimi değildir veya verilerinizle ilgili bilgi içermemektedir." …eğer metin veri, gizlilik, çerezler, GDPR, kullanım şartları, sözleşme veya kullanıcı haklarına dair hiçbir referans içermiyorsa. Sadeleştirilmiş metnin dili Türkçe olmalıdır.`,
    loadingText: "🧠⌛ Basitleştiriliyor...",
    simplifySuccess: "✅ Tebrikler! Bir veri işleme / şartlar metnini basitleştirdiniz ve internet güvenliğinizle ilgili tam karar vericisiniz. Çoğu kişi bunu es geçiyor - ama siz es geçmediniz.",
    loadingText_Scan: "Bir veri işleme metni bulundu. Hızlı bir versiyona mı ihtiyacınız var? Sizin için sadeleştiriyoruz ve dilinize çeviriyoruz..",
    myProgress: "İlerlemem",
    allLevels: "Tüm Seviyeler",
    site: "Site",
    link: "Ziyaret Et",
    levels: [
      "Acemi İnceleyici",        // Level 1
      "Çerez Parçalayıcı",       // Level 2
      "Gizlilik İzleyicisi",     // Level 3
      "Veri Muhafızı",           // Level 4
      "Rıza Komutanı",           // Level 5
      "Politika Fısıldayıcısı",  // Level 6
      "Uyum Ninjası",            // Level 7
      "Yönetmelik Mimarı",       // Level 8
      "Güvenlik Stratejisti",    // Level 9
      "Veri Egemeni 👑"          // Level 10
    ],
    level: "Seviye",
    feedbackPrompt: "Bu sadeleştirmeyi nasıl buldunuz?",
    optionalReason: "Lütfen bu puanı verme sebebinizi açıklayın (opsiyonel)",
    requiredReason: "Lütfen bu puanı verme sebebinizi açıklayın (gerekli)",
    submit: "Gönder",
    feedbackSuccess: "Teşekkür ederiz. Bu sadeleştirme işlemini başarıyla tamamladınız.",
    errMsg1: "Lütfen bir derecelendirme seçin.",
    errMsg2: "Lütfen neden düşük puan verdiğinizi açıklayın.",
    feedbackFailMessage: "Özür dileriz, sizlere daha iyi bir hizmet için çalışmalarımıza devam edeceğiz.",
    autoDetection: "Otomatik Yazı Tespiti",
    trustpilotLoading: "Trustpilot puanı yükleniyor...",
    trustpilotSeeOn: "Trustpilot'ta gör"
},
};

let originalTabId = null;

chrome.runtime.sendMessage({ action: "resetCount" });

function splitTextIntoChunks(text, chunkSize = 6000) {
  const chunks = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + chunkSize, text.length);

    if (end < text.length) {
      let lastPunctuation = Math.max(
        text.lastIndexOf('.', end),
        text.lastIndexOf('!', end),
        text.lastIndexOf('?', end),
        text.lastIndexOf('\n', end)
      );

      if (lastPunctuation > start + 3000) {
        end = lastPunctuation + 1; 
      }
    }

    const chunk = text.substring(start, end).trim();
    chunks.push(chunk);
    start = end;
  }

  return chunks;
}
function formatResponseText(text) {
  text = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  text = text.replace(/^\s*#{1,3}\s*(.*?(GDPR|CCPA).*?)$/gmi, '<br><h1>$1</h1>');

  text = text.replace(/^\s*#{2,3}\s*(.+)$/gm, '<br><h2>$1</h2>');

  text = text.replace(/^\s*\*\*(.+?)\*\*\s*$/gm, '<br><h2>$1</h2>');

  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  text = text.replace(/\*(.*?)\*/g, '<strong>$1</strong>');

  text = text.replace(/\n/g, '<br>');

  return text;
}

function initializeTranslationsIfNotSet() {
  chrome.storage.local.get(["translations", "selectedLanguage"], (result) => {
    if (!result.translations) {
      chrome.storage.local.set({
        translations: translations,
        selectedLanguage: result.selectedLanguage || 'English'  
      }, () => {
        console.log("Initial translations saved to storage.");
      });
    } else {
      console.log("Translations already exist, skipping initialisation.");
    }
  });
}



function applyLanguage(lang) {
  const t = translations[lang] || translations['English'];

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('scanBtn', t.scanPage);
  setText('manualEntryBtn', t.manualEntry);
  setText('simplifyBtn', t.simplify);
  setText('backBtn', t.back);
  setText('simplifiedBackBtn', t.back);
  setText('infoBackBtn', t.back);
  setText('profileBackBtn', t.back);
  setText('subtitle', t.subtitle);
  setText('loading', t.loadingText);
  setText('labelBack', t.back);
  setText('labelMyProgress', t.myProgress);
  setText('labelAllLevels', t.allLevels);
  setText('labelSite', t.site);
  setText('labelLink', t.link);
  setText('labelAutoDetection', t.autoDetection);

  const descMain = document.querySelector('#main-section .description');
  if (descMain) descMain.textContent = t.mainDescription;

  const descForm = document.querySelector('#form-section .description');
  if (descForm) descForm.innerHTML = t.manualDescription;

  const textarea = document.getElementById('manualText');
  if (textarea) textarea.placeholder = t.placeholder;

  const userGuide = document.getElementById('userGuideText');
  if (userGuide) userGuide.textContent = t.userGuideText;

  const profileSection = document.getElementById("profile-section");
  if (profileSection && profileSection.style.display === "flex") {
    renderProfileData();  
  }
}


document.getElementById('infoIcon').addEventListener('click', () => {
  document.getElementById('main-section').style.display = 'none';
  document.getElementById('form-section').style.display = 'none';
  document.getElementById('info-section').style.display = 'flex';
  document.getElementById('main-section').style.display = 'none';
  document.getElementById('profileIcon').style.display = 'none';
});

document.getElementById('infoBackBtn').addEventListener('click', () => {
  document.getElementById('info-section').style.display = 'none';
  document.getElementById('main-section').style.display = 'block';
  document.getElementById('profileIcon').style.display = 'block';
});


const languageSelector = document.getElementById('languageSelector');
const languageDropdown = document.getElementById('languageDropdown');
const selectedFlag = document.getElementById('selectedFlag');
const selectedLanguage = document.getElementById('selectedLanguage');


languageSelector.addEventListener('click', () => {
  languageDropdown.style.display = languageDropdown.style.display === 'flex' ? 'none' : 'flex';
});

document.querySelectorAll('.language-option').forEach(option => {
  option.addEventListener('click', () => {
    const lang = option.dataset.lang;
    const flag = option.dataset.flag;

    selectedFlag.src = flag;
    selectedLanguage.textContent = lang;

    applyLanguage(lang);

    localStorage.setItem('selectedLanguage', lang);

      chrome.storage.local.set({
        selectedLanguage: lang,   
      }, () => {
        console.log("Language has set.");
      });


    localStorage.setItem('selectedFlag', flag);

    languageDropdown.style.display = 'none';
  });
});

document.addEventListener('DOMContentLoaded', () => {
  initializeTranslationsIfNotSet();
  const savedLang = localStorage.getItem('selectedLanguage') || 'English';
  const savedFlag = localStorage.getItem('selectedFlag') || 'assets/uk-flag.png';

  selectedFlag.src = savedFlag;
  selectedLanguage.textContent = savedLang;

  applyLanguage(savedLang);

  const scanBtn = document.getElementById("scanBtn");
  const manualBtn = document.getElementById("manualEntryBtn");

  scanBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tabId = tabs[0]?.id;
      chrome.runtime.sendMessage({ action: "setOriginalTabId", tabId });
      const url = tabs[0]?.url;
  
      if (!tabId) return;
  
      chrome.scripting.executeScript({
        target: { tabId },
        func: () => {
          return !!document.getElementById("policy-helper-modal") || 
                 !!document.getElementById("policyhelper-loading-overlay");
        }
      }, (results) => {
        const modalIsOpen = results?.[0]?.result;
  
        if (modalIsOpen) {
          return;
        }

        chrome.tabs.sendMessage(tabId, { action: "scan_policies", force: true }, (response) => {
          if (chrome.runtime.lastError) {
  
            chrome.scripting.executeScript({
              target: { tabId },
              files: ["content.js"]
            }, () => {
              chrome.tabs.sendMessage(tabId, { action: "scan_policies", force: true }, (secondResponse) => {
                
              });
            });
          } else {
            console.log("Scan Policy Response:", response);
          }
        });
      });
    });
  });
  
  

  document.getElementById("profileIcon").addEventListener("click", () => {
    document.getElementById("main-section").style.display = "none";
    document.getElementById("form-section").style.display = "none";
    document.getElementById("info-section").style.display = "none";
    document.getElementById("simplified-section").style.display = "none";
    document.getElementById("profile-section").style.display = "flex";
    document.getElementById('infoIcon').style.display = 'none';
  
    renderProfileData();
  });
  
  
  document.getElementById("profileBackBtn").addEventListener("click", () => {
    document.getElementById("profile-section").style.display = "none";
    document.getElementById("main-section").style.display = "block";
    document.getElementById('infoIcon').style.display = 'block';
  });
  


  manualBtn.addEventListener("click", () => {
    document.querySelector(".manual-section")?.classList.remove("hidden");
  });

  const autoDetectionSwitch = document.getElementById("autoDetectionSwitch");

  chrome.storage.local.get(["autoDetection"], (result) => {
    const isEnabled = result.autoDetection ?? true; // default: true
    autoDetectionSwitch.checked = isEnabled;
  });

  autoDetectionSwitch.addEventListener("change", () => {
    chrome.storage.local.set({ autoDetection: autoDetectionSwitch.checked }, () => {
      // console.log("Auto detection mode updated:", autoDetectionSwitch.checked);
    });
  });


});


function getLevelInfo(count, lang = 'English') {
  const t = translations[lang] || translations['English'];
  const level = Math.min(10, Math.floor(count / 5) + 1);
  const title = t.levels[level - 1] || "Unknown";
  return { level, title };
}

function renderProfileData() {
  
  chrome.storage.local.get(["simplifyHistory"], (result) => {
    const levelBody = document.getElementById("levelTableBody");
    const history = result.simplifyHistory || [];
    const lang = selectedLanguage.textContent || 'English';
    const { level, title } = getLevelInfo(history.length, lang);
    document.getElementById("userLevelTitle").innerText = `${translations[lang].level} ${level} – ${title}`;

    const tbody = document.querySelector("#simplifyHistoryTable tbody");
    tbody.innerHTML = "";
    history.slice().reverse().forEach(entry => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${entry.title || "Unknown Site"}</td>
        <td><a href="${entry.url}" target="_blank" style="color:#7ecfff;">${translations[lang].link}</a></td>
      `;
      tbody.appendChild(row);
    });

    document.getElementById("levelsTab").textContent = translations[lang].allLevels;
    document.getElementById("historyTab").textContent = translations[lang].myProgress;
    
    levelBody.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const levelTitle = translations[lang].levels[i - 1] || "Unknown";
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${translations[lang].level} ${i}</td>
        <td>${levelTitle}</td>
        <td>${(i - 1) * 5}+</td>
      `;
      levelBody.appendChild(row);
    }

    document.querySelector("#simplifyHistoryTable thead").innerHTML = `
      <tr>
        <th style="text-align:left;">${translations[lang].site}</th>
        <th style="text-align:left;">${translations[lang].link}</th>
      </tr>
    `;
  });
}

document.getElementById("historyTab").addEventListener("click", () => {
  document.getElementById("historyTab").classList.add("active");
  document.getElementById("levelsTab").classList.remove("active");
  document.getElementById("historyTabContent").style.display = "block";
  document.getElementById("levelsTabContent").style.display = "none";
});

document.getElementById("levelsTab").addEventListener("click", () => {
  document.getElementById("historyTab").classList.remove("active");
  document.getElementById("levelsTab").classList.add("active");
  document.getElementById("historyTabContent").style.display = "none";
  document.getElementById("levelsTabContent").style.display = "block";
});



document.getElementById('manualEntryBtn').addEventListener('click', () => {
  document.getElementById('main-section').style.display = 'none';
  document.getElementById('form-section').style.display = 'flex';
});

document.getElementById('backBtn').addEventListener('click', () => {
  document.getElementById('form-section').style.display = 'none';
  document.getElementById('main-section').style.display = 'block';
});

document.getElementById('simplifiedBackBtn').addEventListener('click', () => {
  document.getElementById('simplified-section').style.display = 'none';
  document.getElementById('main-section').style.display = 'block';
});

const manualText = document.getElementById('manualText');
const charCounter = document.getElementById('charCounter');

manualText.addEventListener('input', () => {
  const length = manualText.value.length;
  charCounter.textContent = `${length} / 15000`;
});



document.getElementById('simplifyBtn').addEventListener('click', () => {
  const text = document.getElementById('manualText').value.trim();
  document.getElementById('simplifyErrorMsg').style.display = 'none';
  if (text.length === 0) {
    alert(translations[selectedLanguage.textContent]?.warningText || "Please paste some text first.");
    return;
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const currentTabId = tabs[0]?.id;
    if (!currentTabId) {
      return;
    }

    chrome.runtime.sendMessage({ action: "setOriginalTabId", tabId: currentTabId }, (res) => {
      if (res?.success) {
        startSimplify(text, currentTabId); 
      }
    });
  });
});





function startSimplify(text, originalTabId) {
  document.getElementById('loading').style.display = 'block';

  const currentLang = selectedLanguage.textContent.trim();
  const systemPrompt = translations[currentLang]?.promptInitial || translations['English'].promptInitial;
  const chunks = splitTextIntoChunks(text, 15000);
  let simplifiedResults = [];

  function processChunk(index) {
    if (index >= chunks.length) {
      document.getElementById('loading').style.display = 'none';

      const finalText = simplifiedResults.join('\n\n');
      document.getElementById('simplifiedText').innerHTML = formatResponseText(finalText);
      document.getElementById('main-section').style.display = 'none';
      document.getElementById('form-section').style.display = 'none';
      document.getElementById('info-section').style.display = 'none';
      document.getElementById('simplified-section').style.display = 'flex';

      chrome.tabs.sendMessage(originalTabId, {
        action: "replaceAllText",
        newText: finalText
      }, (response) => {

      });
      if (finalText.length > 150) {
        renderManualFeedback(finalText);
      }
      return;
    }

    chrome.tabs.sendMessage(originalTabId, { action: "showSimplifyingBanner" });

    chrome.runtime.sendMessage({
      action: "simplifyText",
      text: chunks[index],
      systemPrompt: systemPrompt
    }, (response) => {
      if (response.success) {
        simplifiedResults.push(response.content);
        processChunk(index + 1);
      } else {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('simplifyErrorMsg').style.display = 'block';
        document.getElementById('simplifyErrorMsg').textContent = "Simplification failed: Server Problem";
        console.error('Error simplifying text:', response.error);
        document.getElementById('simplifiedText').textContent = "An error occurred: " + response.error;
      }
    });

  }



  processChunk(0);
}

function renderManualFeedback(finalText) {
  const container = document.getElementById("manualFeedbackContainer");
  const promptText = translations[selectedLanguage.textContent]?.feedbackPrompt || "How did you find this simplification?";
  const optionalReason = translations[selectedLanguage.textContent]?.optionalReason || "(optional)";
  const requiredReason = translations[selectedLanguage.textContent]?.requiredReason || "(required)";
  const submitLabel = translations[selectedLanguage.textContent]?.submit || "Submit";

  let selectedRating = 0;
  const starContainer = document.getElementById("manualStarContainer");
  const commentBox = document.getElementById("manualFeedbackComment");
  const errorMsg = document.getElementById("manualFeedbackError");
  const submitBtn = document.getElementById("manualFeedbackSubmit");

  document.getElementById("manualFeedbackPrompt").textContent = promptText;
  commentBox.placeholder = optionalReason;
  submitBtn.textContent = submitLabel;
  container.style.display = "block";

  starContainer.innerHTML = "";
  const stars = Array.from({ length: 5 }, (_, i) => {
    const star = document.createElement('span');
    star.textContent = '☆';
    star.style.cssText = `
      font-size: 1.5rem;
      cursor: pointer;
      margin-right: 5px;
      color: #ccc;
    `;
    star.addEventListener('click', () => {
      selectedRating = i + 1;
      stars.forEach((s, index) => {
        s.textContent = index <= i ? '★' : '☆';
        s.style.color = index <= i ? '#ffce31' : '#ccc';
      });
      commentBox.placeholder = selectedRating <= 3 ? requiredReason : optionalReason;
      errorMsg.style.display = "none";
    });
    return star;
  });
  starContainer.append(...stars);

  submitBtn.onclick = () => {
    const feedback = commentBox.value.trim();
    errorMsg.style.display = "none";

    if (selectedRating <= 0) {
      errorMsg.textContent = translations[selectedLanguage.textContent]?.errMsg1 || "Please select a rating.";
      errorMsg.style.display = "block";
      return;
    }

    if (selectedRating <= 3 && feedback.length < 3) {
      errorMsg.textContent = translations[selectedLanguage.textContent]?.errMsg2 || "Please explain why you gave a low rating.";
      errorMsg.style.display = "block";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    chrome.runtime.sendMessage({
      action: "submitFeedback",
      rating: selectedRating,
      comment: feedback,
      lang: selectedLanguage.textContent,
      timestamp: new Date().toISOString(),
      simplifiedText: finalText,
      pageUrl: "manual-entry"
    }, (response) => {
      if (!response?.success) {
        errorMsg.textContent = "⚠️ Feedback failed: " + (response?.error || "Unknown error");
        errorMsg.style.display = "block";
        submitBtn.disabled = false;
        submitBtn.textContent = submitLabel;
        return;
      }

      const feedbackMessage = selectedRating <= 3
        ? translations[selectedLanguage.textContent]?.feedbackFailMessage || "We're sorry, we will continue working to improve."
        : translations[selectedLanguage.textContent]?.feedbackSuccess || "Thank you. Feedback submitted.";

      container.innerHTML = `
        <p style="margin-top: 20px; color:#ccc; font-weight: bold;">✅ ${feedbackMessage}</p>
      `;

    });
  };
}







