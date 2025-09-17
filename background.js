const translations = { // For the first setup, executed once.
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

function incrementSimplifiedCount() {
  chrome.storage.local.get(['simplifiedCount'], (res) => {
    const current = res.simplifiedCount || 0;
    const updated = current + 1;

    chrome.storage.local.set({ simplifiedCount: updated }, () => {
      chrome.action.setBadgeText({ text: updated.toString() });
      chrome.action.setBadgeBackgroundColor({ color: "#4CAF50" });
    });
  });
}

function resetSimplifiedCount() {
  chrome.storage.local.set({ simplifiedCount: 0 }, () => {
    chrome.action.setBadgeText({ text: "" });
  });
}


chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.action === "registerSelfAsOriginal") {
    const tabId = sender.tab?.id;
    if (tabId) {
      originalTabId = tabId;
      sendResponse({ success: true });
    } else {
      sendResponse({ success: false });
    }
  }

  if (request.action === "setOriginalTabId") {
    originalTabId = request.tabId;
    sendResponse({ success: true });
  }

  else if (request.action === "getOriginalTabId") {
    sendResponse({ tabId: originalTabId });
  }

  if (request.action === "requestTabId") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        originalTabId = tabs[0].id;
      } else {
        console.warn("No tab found.");
      }
    });
  }  

  if (request.action === "incrementCount") {
    incrementSimplifiedCount();
    chrome.tabs.get(originalTabId, (tab) => {
      if (chrome.runtime.lastError || !tab) {
        return;
      }
  
      const entry = {
        url: tab.url || "unknown",
        title: tab.title || "Unknown Site",
        simplifiedAt: new Date().toISOString()
      };
  
      chrome.storage.local.get(["simplifyHistory"], (result) => {
        const history = result.simplifyHistory || [];
        const isAlreadySimplified = history.some(item => item.url === tab.url);
  
        if (!isAlreadySimplified) {
          history.push(entry);
          chrome.storage.local.set({ simplifyHistory: history });
        }
      });
    });
  }

  if (request.action === "fetchTrustpilotScore") {
    const tryDomains = [request.domain, request.fallbackDomain].filter(Boolean);
  
    const tryFetch = async () => {
      for (const d of tryDomains) {
        try {
          const res = await fetch(`http://46.31.77.92:5001/trustpilot-score?domain=${d}`);
          const data = await res.json();
          if (data.success && data.rating !== "N/A") {
            return sendResponse(data);
          }
        } catch (e) {
          continue;
        }
      }
      return sendResponse({ success: false });
    };
  
    tryFetch();
    return true;
  }
  
  
  if (request.action === "resetCount") {
    resetSimplifiedCount();
  }  

  if (request.action === "simplifyText") {
    const { text, systemPrompt } = request;

    fetch("http://46.31.77.92:5001/simplify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text, systemPrompt })
    })
    .then(res => res.json())
    .then(data => sendResponse(data))
    .catch(err => sendResponse({ success: false, error: err.message == "Failed to fetch" ? "Server Problem" : err.message }));

    return true;
  }

  if (request.action === "submitFeedback") {
    fetch("http://46.31.77.92:5001/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        rating: request.rating,
        comment: request.comment,
        lang: request.lang,
        timestamp: request.timestamp,
        simplifiedText: request.simplifiedText,
        pageUrl: request.pageUrl
      })
    })
      .then(res => res.json())
      .then(data => sendResponse({ success: data.success, error: data.error }))
      .catch(err => sendResponse({ success: false, error: err.message }));
  
    return true; 
  }  

  if (request.action === "incrementWebsiteCount") {
    const domain = request.domain;  
  
    fetch("http://46.31.77.92:5001/increment-website-count", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain })  
    })
      .then(res => res.json())
      .then(data => sendResponse(data))
      .catch(err => sendResponse({ success: false, error: err.message }));
  
    return true; 
  }

  if (request.action === "getWebsiteCount") {
    const domain = request.domain;
  
    fetch(`http://46.31.77.92:5001/website-count?domain=${domain}`)
      .then(res => res.json())
      .then(data => sendResponse(data))
      .catch(err => sendResponse({ success: false, error: err.message }));
  
    return true; 
  }
  
  
  if (request.action === "notify") {
    chrome.notifications.create({
      type: "basic",
      iconUrl: "assets/icon.png",
      title: request.title || "Notification",
      message: request.message || "Message from extension"
    });
  }
});

