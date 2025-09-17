const POLICY_KEYWORDS_MAP = {
  English: [
    "privacy policy", "privacy", "data", "personal information", "terms", "cookie", "agreement", "policy", "notice",
    "gdpr", "ccpa", "protection", "user rights",
    "terms of use", "user agreement", "conditions of use", "terms and conditions",
    "disclaimer", "legal notice", "site rules", "community rules"
  ],
  Türkçe: [
    "gizlilik", "gizliliği", "veri", "kişisel bilgi", "şartlar", "koşullar", "çerez", "sözleşme", "politika", "bildirim",
    "kvkk", "aydınlatma metni", "işleme", "güvenlik", "koruma", "kullanıcı hakları",
    "kullanım koşulları", "kullanıcı sözleşmesi", "şartlar ve koşullar", "feragatname",
    "hukuki uyarı", "site kuralları", "topluluk kuralları"
  ],
  Deutsch: [
    "datenschutz", "daten", "personenbezogene daten", "bedingungen", "cookie", "vereinbarung", "richtlinie", "hinweis",
    "ds-gvo", "verarbeitung", "sicherheit", "schutz", "nutzerrechte",
    "nutzungsbedingungen", "benutzervereinbarung", "rechtliche hinweise", "haftungsausschluss",
    "allgemeine geschäftsbedingungen", "agb", "seitenregeln", "gemeinschaftsregeln"
  ],
  Français: [
    "confidentialité", "données", "informations personnelles", "conditions", "cookie", "accord", "politique", "avis",
    "rgpd", "traitement", "sécurité", "protection", "droits des utilisateurs",
    "conditions d'utilisation", "accord utilisateur", "mention légale", "exclusion de responsabilité",
    "conditions générales", "règles du site", "règles de la communauté"
  ]
};


const POLICY_KEYWORDS = [...new Set(Object.values(POLICY_KEYWORDS_MAP).flat())];
const POLICY_REGEX = new RegExp(POLICY_KEYWORDS.join("|"), "i");
const VALID_TAGS = ['p', 'div', 'article', 'section', 'span', 'main', 'td', 'li', 'h1', 'h2', 'h3', 'pre'];

let hasScanned = false;
let foundPolicies = [];

function getUniqueSelector(el) {
  if (!el) return "";
  if (el.id) return `#${el.id}`;
  if (el.className) return `${el.tagName.toLowerCase()}.${el.className.trim().split(/\s+/).join('.')}`;
  return el.tagName.toLowerCase();
}

function trimToFirstPolicyKeyword(text) {
  const keywords = [...new Set(Object.values(POLICY_KEYWORDS_MAP).flat())];

  let lowestIndex = -1;
  let matchedKeyword = "";

  for (const keyword of keywords) {
    const index = text.toLowerCase().indexOf(keyword.toLowerCase());
    if (index !== -1 && (lowestIndex === -1 || index < lowestIndex)) {
      lowestIndex = index;
      matchedKeyword = keyword;
    }
  }

  if (lowestIndex !== -1) {
    //console.log(`Trimming to keyword: "${matchedKeyword}" at position ${lowestIndex}`);
    return text.slice(lowestIndex).trim();
  } else {
    //console.log("No keyword found, using full text.");
    return text;
  }
}


function showLoadingOverlay(errorMessage = null, showLoading = true) {
  chrome.storage.local.get(["selectedLanguage", "translations"], (result) => {
    const langKey = result.selectedLanguage || 'English';
    const loadingText = result.translations?.[langKey]?.loadingText_Scan || "A data processing text was found. We are now simplifying it for you and translating it into your language..";
    const gifUrl = chrome.runtime.getURL("assets/loading.gif");

    const existing = document.getElementById("policyhelper-loading-overlay");
    if (existing) existing.remove();

    const overlay = document.createElement("div");
    overlay.id = "policyhelper-loading-overlay";
    overlay.style.cssText = `
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      background-color: rgba(0, 0, 0, 0.7);
      z-index: 9999;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: white;
      font-family: sans-serif;
      padding: 0 20px;
      text-align: center;
    `;

    if (errorMessage) {
      overlay.innerHTML = `
        <div style="
          background-color: rgba(255, 0, 0, 0.15);
          border: 1px solid red;
          padding: 16px 24px;
          border-radius: 8px;
          max-width: 600px;
          color: #ffdddd;
          font-size: 1rem;
          font-weight: bold;
        ">
          ⚠️ ${errorMessage}
        </div>
        <div style="
          margin-top: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        ">
          <img src="${chrome.runtime.getURL('assets/icon.png')}" style="width: 20px; height: 20px;">
          <span style="font-size: 1rem; color: #ffffff;">PolicyHelper</span>
        </div>
      `;
    } else if (showLoading) {
      overlay.innerHTML = `
        <img src="${gifUrl}" style="width: 80px; height: 80px; margin-bottom: 20px;">
        <div style="
          color: white;
          padding: 10px 16px;
          border-radius: 6px;
          font-weight: bold;
          font-size: 1rem;
        ">
          ${loadingText}
        </div>
        <div style="
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
        ">
          <img src="${chrome.runtime.getURL('assets/icon.png')}" style="width: 20px; height: 20px;">
          <span style="font-size: 1rem; color: #ffffff;">PolicyHelper</span>
        </div>
      `;
    } else {
      overlay.innerHTML = `
        <img src="${gifUrl}" style="width: 80px; height: 80px;">
      `;
    }

    document.body.appendChild(overlay);
  });
}



function hideLoadingOverlay() {
  const overlay = document.getElementById("policyhelper-loading-overlay");
  if (overlay) overlay.remove();
}

function isPageRelevant(foundPolicies) {
  const url = window.location.href.toLowerCase();
  const minMatches = 1;
  const urlRelevant = POLICY_KEYWORDS.some(kw => url.includes(kw.toLowerCase()));
  return foundPolicies.length >= minMatches && urlRelevant;
}


function hasPolicyDensity(text) {
  const matches = text.match(POLICY_REGEX)?.length || 0;
  const words = text.split(/\s+/).length;
  return matches / words > 0.005; 
}

function scanPage(force = false, showLoadingText = !force) {

  chrome.runtime.sendMessage({ action: "requestTabId" });

  if (
    document.getElementById("policy-helper-modal") ||
    document.getElementById("policyhelper-loading-overlay")
  ) {
    return;
  }

  if (force) {
    hasScanned = false;
  }

  if (hasScanned) {
    return;
  }

  foundPolicies = [];
  const elements = document.querySelectorAll(VALID_TAGS.join(','));

  elements.forEach(el => {
    if (el.closest("nav, header, footer, aside, menu")) return;
    const text = el.textContent?.trim();
    if (text && text.split(/\s+/).length > 50 && POLICY_REGEX.test(text)) {
      foundPolicies.push({
        text,
        selector: getUniqueSelector(el)
      });
    }
  });

  document.querySelectorAll('h1, h2, h3').forEach(el => {
    const headingText = el.textContent?.trim();
    if (headingText && POLICY_REGEX.test(headingText)) {
      const parent = el.closest('section, article, div[class*="policy"], div[class*="content"], div[class*="legal"]');
      if (parent) {
        const fullText = parent.innerText?.trim();
        if (fullText && fullText.length > 500 && hasPolicyDensity(fullText)) {
          foundPolicies.push({
            text: fullText,
            selector: getUniqueSelector(parent)
          });
        }
      }
    }
  });

  const uniqueSelectors = new Set();
  foundPolicies = foundPolicies.filter(p => {
    if (uniqueSelectors.has(p.selector)) return false;
    uniqueSelectors.add(p.selector);
    return true;
  });

  chrome.storage.local.set({ scannedPolicies: foundPolicies }, () => {
    const blockedDomains = [
      "google.com/search",
      "google.com/results",
      "bing.com/search",
      "yandex.com/search",
      "duckduckgo.com/",
      "linkedin.com/search",
      "youtube.com/results",
      "facebook.com/search",
      "twitter.com/search",
      "x.com/search",
      "wikipedia.com/"
    ];

    const currentUrl = window.location.href.toLowerCase();
    const isBlockedDomain = blockedDomains.some(domain => currentUrl.includes(domain));


    if (force) {
      if (!isBlockedDomain) {
        if (showLoadingText) {
          showLoadingOverlay(null, true);
        } else {
          showLoadingOverlay(null, false); 
        }
        simplifyPolicies();
      }
    } else {
      const urlRelevant = POLICY_KEYWORDS.some(kw => currentUrl.includes(kw.toLowerCase()));

      if (isPageRelevant(foundPolicies) && urlRelevant && !isBlockedDomain) {
        if (showLoadingText) {
          showLoadingOverlay(null, true); 
        } else {
          showLoadingOverlay(null, false); 
        }
        simplifyPolicies();
      } else {
        chrome.runtime.sendMessage({ action: "clearBadge" });
      }
    }
  });

  hasScanned = true;
}

function simplifyPolicies() {
  const fullText = document.body.innerText || "";
  const trimmedText = trimToFirstPolicyKeyword(fullText); 

  chrome.storage.local.get(["selectedLanguage", "translations"], (result) => {
    const langKey = (result.selectedLanguage || 'English');
    const translations = result.translations || {};
    //console.log(result.selectedLanguage);
    //console.log(translations);
    const fallbackPrompt = `You are a legal document simplifier. The text provided may be a privacy policy, terms of use, membership agreement, data-handling declaration, or any other legal document related to how users interact with a digital platform. Even if only part of the document contains information about personal data, privacy, cookies, GDPR, or user data rights, you must simplify the *entire text* for easy reading. Your output should be written in British English and should reduce the word count by at least 50%. Structure the result under clear headings like: "User Responsibilities", "Content Policy", "Fees", "Data Sharing", "Key Risks for Your Data", etc. Always include a section titled: **"Key Risks for Your Data"**. If risks exist, explain them clearly. If no clear risks are found, write: *"According to GDPR and CCPA, there are no specific risks for your data in this section."* ⚠️ Do **not** skip simplification even if only a small part of the text is about data processing. ⚠️ Only reply with: *"Sorry, this is not a data-handling declaration or it does not contain information about your data."* ...if the text **does not include any references** to data, privacy, cookies, terms of use, agreement, GDPR, or user rights at all. The language of the simplified text must be British English.`;

    const systemPrompt = translations[langKey]?.promptInitial || translations['English']?.promptInitial || fallbackPrompt;

   chrome.runtime.sendMessage({
      action: "simplifyText",
      text: trimmedText,
      systemPrompt: systemPrompt
    }, (response) => {
      if (response && response.success) {
        const content = response.content || "";
        if (content.length > 150) {
          chrome.runtime.sendMessage({ action: "incrementCount" });         
        }
        injectSimplifiedText(content);
      }
      else {
        const errorMessage = response?.error || "Unknown error during simplification.";
        hideLoadingOverlay();
        showLoadingOverlay(`Simplification failed:\n${errorMessage}`, null);
      }
    });
  });
}


function formatResponseText(text) {
  text = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

  text = text.replace(/^\s*#{1,3}\s*(.*?(GDPR|CCPA).*?)$/gmi, '<br><h1>$1</h1>');

  text = text.replace(/^\s*#{2,3}\s*(.+)$/gm, '<br><h2>$1</h2>');

  text = text.replace(/^\s*\*\*(.+?)\*\*\s*$/gm, '<br><h2>$1</h2>');

  text = text.replace(/\*\*(.*?)\*\*/g, '<br><strong>$1</strong>');

  text = text.replace(/\n/g, '<br>');

  return text;
}


function injectSimplifiedText(simplified) {
  hideLoadingOverlay();
  const simplifiedHTML = formatResponseText(simplified);

  chrome.storage.local.get(["selectedLanguage", "translations"], (result) => {
    const langKey = result.selectedLanguage || 'English';
    const translations = result.translations || {};
    const successText = translations[langKey]?.simplifySuccess || "✅ Congratulations! You have simplified a data processing / terms text and are the full decision maker regarding your internet security. Most people skip this - but you did not.";

    const modalWrapper = document.createElement('div');
    modalWrapper.id = 'policy-helper-modal';
    modalWrapper.style.cssText = `
      position: fixed;
      top: 0; left: 0;
      width: 100vw; height: 100vh;
      background-color: rgba(0, 0, 0, 0.7); 
      z-index: 999999;
      display: flex;
      justify-content: center;
      align-items: center;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      background-color: rgba(0, 0, 0, 0.45);
      color: #f0f0f0;
      border: 1px solid #888;
      max-height: 85vh;
      width: 62vw;
      overflow-y: auto;
      padding: 24px 32px;
      border-radius: 8px;
      box-shadow: 0 0 12px rgba(0,0,0,0.4);
      font-family: 'Segoe UI', sans-serif;
      font-size: 0.95rem;
      line-height: 1.6;
      position: relative;
    `;

    const headerBar = document.createElement("div");
    headerBar.style.cssText = `
      position: absolute;
      top: 12px;
      right: 48px;
      display: flex;
      align-items: center;
      gap: 8px;
    `;
    
    headerBar.innerHTML = `
      <img src="${chrome.runtime.getURL('assets/icon.png')}" style="width: 20px; height: 20px;">
      <span style="font-size: 1rem; font-weight: bold; color: #ffffff;">PolicyHelper</span>
    `;
    

    if(simplified.length < 150)
    {
      modalContent.innerHTML = `
      <style>
        h1 {
          color: #ffffff;
          font-size: 1.6rem;
          font-weight: bold;
          margin-top: 1.5em;
          border-top: 1px solid #666;
          padding-top: 0.5em;
        }
        h2 {
          color: #ffffff;
          font-size: 1.3rem;
          font-weight: bold;
          margin-top: 1.2em;
        }
        strong {
          color: #ffffff;
          font-weight: bold;
        }
        br + h2 {
          margin-top: 1.2em;
        }
      </style>
      <div>${simplifiedHTML}</div>
    `;
    }
      else{
        modalContent.innerHTML = `
        <style>
          h1 {
            color: #ffffff;
            font-size: 1.6rem;
            font-weight: bold;
            margin-top: 1.5em;
            border-top: 1px solid #666;
            padding-top: 0.5em;
          }
          h2 {
            color: #ffffff;
            font-size: 1.3rem;
            font-weight: bold;
            margin-top: 1.2em;
          }
          strong {
            color: #ffffff;
            font-weight: bold;
          }
          br + h2 {
            margin-top: 1.2em;
          }
          .success-banner {
            background-color: rgb(23, 100, 41);
            color: #fff;
            border-radius: 6px;
            padding: 12px 16px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 1rem;
            max-width: 70%; 
          }
        </style>
        <div class="success-banner"> ${successText}</div>
        <div>${simplifiedHTML}</div>
      `;
      }
   

    const feedbackSection = document.createElement('div');
    feedbackSection.style.cssText = `
      margin-top: 30px;
      border-top: 1px solid #666;
      padding-top: 20px;
      color: #fff;
    `;

    const prompt = translations[langKey]?.feedbackPrompt || "How did you find this simplification?";
    const optionalText = translations[langKey]?.optionalReason || "(optional)";
    const requiredText = translations[langKey]?.requiredReason || "(required)";
    const submitLabel = translations[langKey]?.submit || "Submit";


    const errorMessage = document.createElement('div');
    errorMessage.style.cssText = `
      display: none;
      color: #ff4d4f;
      font-weight: bold;
      margin-top: 10px;
      font-size: 0.95rem;
    `;

    let selectedRating = 0;
    const stars = Array.from({ length: 5 }, (_, i) => {
      const star = document.createElement('span');
      star.textContent = '☆';
      star.style.cssText = `
        font-size: 1.5rem;
        cursor: pointer;
        margin-right: 5px;
      `;
      star.addEventListener('click', () => {
        selectedRating = i + 1;
        if(selectedRating >= 3)
        {
          errorMessage.style.display = 'none';
        }
        stars.forEach((s, index) => {
          s.textContent = index <= i ? '★' : '☆';
          s.style.color = index <= i ? '#ffce31' : '#ccc';
        });
        commentBox.placeholder = selectedRating <= 3 ? requiredText : optionalText;
      });
      return star;
    });

    const starContainer = document.createElement('div');
    starContainer.style.cssText = `margin: 10px 0;`;
    starContainer.append(...stars);

    const commentBox = document.createElement('textarea');
    commentBox.placeholder = optionalText;
    commentBox.style.cssText = `
      width: 100%;
      height: 80px;
      margin-top: 10px;
      padding: 10px;
      border-radius: 6px;
      border: 1px solid #888;
      font-family: inherit;
      font-size: 0.9rem;
      background-color: #111;
      color: #fff;
      resize: vertical;
    `;

    const submitBtn = document.createElement('button');
    submitBtn.textContent = submitLabel;
    submitBtn.style.cssText = `
      margin-top: 12px;
      padding: 8px 16px;
      font-size: 0.95rem;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      background-color: #151735;
      color: #fff;
    `;

    let feedbackSubmitting = false;

    submitBtn.addEventListener('click', () => {
      if (feedbackSubmitting) return; 
      feedbackSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
    
      const feedback = commentBox.value.trim();
      errorMessage.style.display = 'none';
    
      if (selectedRating <= 0) {
        errorMessage.textContent = translations[langKey]?.errMsg1 || "Please select a rating.";
        errorMessage.style.display = 'block';
        feedbackSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = translations[langKey]?.submit || "Submit";
        return;
      }
    
      if (selectedRating <= 3 && feedback.length < 3) {
        errorMessage.textContent = translations[langKey]?.errMsg2 || "Please explain why you gave a low rating.";
        errorMessage.style.display = 'block';
        feedbackSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = translations[langKey]?.submit || "Submit";
        return;
      }
    
      const successMessage = selectedRating <= 3
        ? (translations[langKey]?.feedbackFailMessage || "We're sorry, we will continue working to improve.")
        : (translations[langKey]?.feedbackSuccess || "Thank you. You have successfully completed this simplification.");  
    
      chrome.runtime.sendMessage({
        action: "submitFeedback",
        rating: selectedRating,
        comment: feedback,
        lang: langKey,
        timestamp: new Date().toISOString(),
        simplifiedText: simplified,
        pageUrl: window.location.href 
      }, (response) => {
        if (!response?.success) {
          showLoadingOverlay("Feedback failed: " + ((response?.error == "Failed to fetch" ? "Server Problem" : response?.error) || "Server Problem"), null);
          modalWrapper.remove();
          return;
        }
    
        [...modalContent.children].forEach(child => child.remove());
    
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = `
          position: absolute;
          top: 10px;
          right: 16px;
          background: transparent;
          color: #f0f0f0;
          border: none;
          font-size: 1.5rem;
          font-weight: bold;
          cursor: pointer;
        `;
        closeBtn.addEventListener('click', () => {
          modalWrapper.remove();
        });
    
        const doneText = document.createElement('div');
        doneText.innerHTML = `
          <div style="text-align: center; margin-top: 50px;">
            <p style="font-size: 1.2rem; font-weight: bold; color:#ccc;">${successMessage}</p>
            <img src="${chrome.runtime.getURL('assets/icon.png')}" style="width: 40px; height: 40px; margin-top: 16px;" />
            <div style=" color:#ccc; font-size: 1rem; margin-top: 6px;">PolicyHelper</div>
          </div>
        `;
        modalContent.appendChild(doneText);
        modalContent.appendChild(closeBtn);
      });
    });
    

    feedbackSection.innerHTML = `<p style="margin-bottom: 6px; color:#ccc;">${prompt}</p>`;
    feedbackSection.appendChild(starContainer);
    feedbackSection.appendChild(commentBox);
    feedbackSection.appendChild(errorMessage);
    feedbackSection.appendChild(submitBtn);
    if(simplified.length>150)
    {
      modalContent.appendChild(feedbackSection);

      const trustBox = document.createElement("div");
      trustBox.id = "trustpilot-score";
      trustBox.style.cssText = `
        padding: 12px;
        margin-top: 20px;
        margin-bottom: 20px;
        background-color: rgba(0, 128, 0, 0.15);
        border: 1px solid green;
        border-radius: 6px;
        font-size: 0.85rem;
        color: #d0ffd0;
        display: flex;
        align-items: center;
        gap: 10px;
      `;

      trustBox.innerHTML = `
      <img src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Trustpilot_logo_2022.svg" alt="Trustpilot" style="height: 20px;">
      <span>${translations[langKey]?.trustpilotLoading || "Loading Trustpilot rating..."}</span>
      `;
    

      modalContent.insertBefore(trustBox, feedbackSection);

      const domain = location.hostname.replace(/^www\./, '');
      const fallbackDomain = domain.split('.').slice(-2).join('.');   
         

      chrome.runtime.sendMessage({
        action: "fetchTrustpilotScore",
        domain,
        fallbackDomain
      }, (data) => {
        if (chrome.runtime.lastError || !data?.success) {
          switch(langKey)
          {
            case 'English':
              trustBox.innerHTML = `<span>${`No Trustpilot rating available for ${domain}`}</span>`;
              break;
            case 'Türkçe':
              trustBox.innerHTML = `<span>${`${domain} için Trustpilot derecelendirmesi mevcut değil`}</span>`;
              break;
            case 'Deutsch':
              trustBox.innerHTML = `<span>${`Für ${domain} ist keine Trustpilot-Bewertung verfügbar`}</span>`;
              break;
            case 'Français':
              trustBox.innerHTML = `<span>${`Aucune évaluation Trustpilot disponible pour ${domain}`}</span>`;
              break;
            default:
              trustBox.innerHTML = `<span>${`No Trustpilot rating available for ${domain}`}</span>`;
              break;
          }
          return;
        }
        console.log(langKey);
        switch(langKey)
        {
          case 'English':
            trustBox.innerHTML = `
            <img src="https://freecoursesinengland.co.uk/wp-content/uploads/2021/12/trustpilot-inline-white.png" alt="Trustpilot" style="height: 20px;">
            <span>${`<strong>${domain}</strong> is rated <strong>${data.rating}</strong> / 5 based on <strong>${data.reviews} reviews</strong>`}</span>
            <a href="${data.trustpilotUrl}" target="_blank" style="margin-left:auto; color: #aaffaa;">${translations[langKey]?.trustpilotSeeOn || "See on Trustpilot"}</a>
          `;
            break;
          case 'Türkçe':
            trustBox.innerHTML = `
            <img src="https://freecoursesinengland.co.uk/wp-content/uploads/2021/12/trustpilot-inline-white.png" alt="Trustpilot" style="height: 20px;">
            <span>${`<strong>${domain}</strong>, <strong>${data.reviews}</strong> incelemeye göre <strong>${data.rating}</strong> / 5 olarak derecelendirildi`}</span>
            <a href="${data.trustpilotUrl}" target="_blank" style="margin-left:auto; color: #aaffaa;">${translations[langKey]?.trustpilotSeeOn || "Trustpilot'ta gör"}</a>
          `;
            break;
          case 'Deutsch':
            trustBox.innerHTML = `
            <img src="https://freecoursesinengland.co.uk/wp-content/uploads/2021/12/trustpilot-inline-white.png" alt="Trustpilot" style="height: 20px;">
            <span>${`<strong>${domain}</strong> hat eine Bewertung von <strong>${data.rating}</strong> / 5 basierend auf <strong>${data.reviews}</strong> Bewertungen`}</span>
            <a href="${data.trustpilotUrl}" target="_blank" style="margin-left:auto; color: #aaffaa;">${translations[langKey]?.trustpilotSeeOn || "Auf Trustpilot ansehen"}</a>
          `;
            break;
          case 'Français':
            trustBox.innerHTML = `
            <img src="https://freecoursesinengland.co.uk/wp-content/uploads/2021/12/trustpilot-inline-white.png" alt="Trustpilot" style="height: 20px;">
            <span>${`<strong>${domain}</strong> est noté <strong>${data.rating}</strong> / 5 sur la base des avis <strong>${data.reviews}</strong>`}</span>
            <a href="${data.trustpilotUrl}" target="_blank" style="margin-left:auto; color: #aaffaa;">${translations[langKey]?.trustpilotSeeOn || "Voir sur Trustpilot"}</a>
          `;
            break;
          default:
            trustBox.innerHTML = `
            <img src="https://freecoursesinengland.co.uk/wp-content/uploads/2021/12/trustpilot-inline-white.png" alt="Trustpilot" style="height: 20px;">
            <span>${`<strong>${domain}</strong> is rated <strong>${data.rating}</strong> / 5 based on <strong>${data.reviews} reviews</strong>`}</span>
            <a href="${data.trustpilotUrl}" target="_blank" style="margin-left:auto; color: #aaffaa;">${'See on Trustpilot'}</a>
          `;
            break;
        }


      });

      const websiteCountBox = document.createElement("div");
      websiteCountBox.id = "website-count-box";
      websiteCountBox.style.cssText = `
        padding: 10px;
        margin-top: 10px;
        margin-bottom: 10px;
        background-color: rgba(0, 0, 128, 0.15);
        border: 1px solid #003366;
        border-radius: 6px;
        font-size: 0.85rem;
        color: #d0d0ff;
        display: flex;
        align-items: center;
      `;

      chrome.runtime.sendMessage({
        action: "incrementWebsiteCount",
        domain
      }, (response) => {
        if (chrome.runtime.lastError || !response?.success) {
          websiteCountBox.innerHTML = `<span>Unable to fetch usage data.</span>`;
        } else {
          const count = response.count;
          switch(langKey) {
            case "English":
              websiteCountBox.innerHTML = `<span>This page has been simplified <strong>${count}</strong> ${count != 1 ? 'times' : 'time'} by our users.</span>`;
              break;
            case "Türkçe":
              websiteCountBox.innerHTML = `<span>Bu sayfa kullanıcılarımız tarafından <strong>${count}</strong> kez sadeleştirildi.</span>`;
              break;
            case "Deutsch":
              websiteCountBox.innerHTML = `<span>Diese Seite wurde von unseren Nutzern <strong>${count}</strong> mal vereinfacht.</span>`;
              break;
            case "Français":
              websiteCountBox.innerHTML = `<span>Cette page a été simplifiée <strong>${count}</strong> fois par nos utilisateurs.</span>`;
              break;
            default:
              websiteCountBox.innerHTML = `<span>This page has been simplified <strong>${count}</strong> times by our users.</span>`;
          }
        }

        modalContent.insertBefore(websiteCountBox, trustBox);
      });

    }
    else{
      const closeBtn = document.createElement('button');
      closeBtn.textContent = '✕';
      closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 16px;
        background: transparent;
        color: #f0f0f0;
        border: none;
        font-size: 1.5rem;
        font-weight: bold;
        cursor: pointer;
      `;
      closeBtn.addEventListener('click', () => {
        modalWrapper.remove();
      });
      modalContent.appendChild(closeBtn);
    }
    modalContent.appendChild(headerBar);
    modalWrapper.appendChild(modalContent);
    document.body.appendChild(modalWrapper);
  });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "scan_policies") {
    scanPage(request.force || false, false);
    sendResponse({ success: true });
    return true;
  }
});

window.addEventListener('load', () => {
  chrome.storage.local.get(["autoDetection"], (result) => {
    const autoEnabled = result.autoDetection ?? true;
    if (autoEnabled) {
      setTimeout(() => {
        scanPage();
      }, 1000);
    }
  });
});

