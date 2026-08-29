/* ==========================================================================
   DualLink Hub & Generator - Core Application Script
   ========================================================================== */

// Clean URL helper: removes .html extension from browser address bar on GitHub Pages
(function cleanURL() {
    if (window.location.pathname.endsWith('.html')) {
        let cleanPath = window.location.pathname.replace(/\.html$/, '');
        if (cleanPath.endsWith('/index')) {
            cleanPath = cleanPath.slice(0, -6) || '/';
        }
        window.history.replaceState(null, '', cleanPath + window.location.search + window.location.hash);
    }
})();

// Open two links with popup blocker detection
function openTwoLinks(adUrl, targetUrl) {
    if (!adUrl || !targetUrl) {
        alert("⚠️ Invalid URLs provided.");
        return;
    }
    
    let adWindow = window.open(adUrl, '_blank');
    let targetWindow = window.open(targetUrl, '_blank');

    if (!adWindow || adWindow.closed || typeof adWindow.closed === 'undefined' || 
        !targetWindow || targetWindow.closed || typeof targetWindow.closed === 'undefined') {
        
        alert("🚫 ඔබගේ බ්‍රව්සරයේ Popup-blocker සක්‍රීය වී ඇති නිසා Link වෙත පිවිසිය නොහැක. කරුණාකර Popup-blocker අක්‍රිය කරන්න.\n\n(Popup blocker detected. Please allow popups for this site to open both links.)");
    }
}

// URL Encoder & Decoder for universal shareable web pages (works for all users on all devices)
function encodeItemToURL(item) {
    try {
        const jsonStr = JSON.stringify({
            t: item.title || '',
            b: item.btnText || '',
            a: item.adLink || '',
            m: item.mainLink || '',
            c: item.theme || 'crimson'
        });
        return encodeURIComponent(btoa(unescape(encodeURIComponent(jsonStr))));
    } catch (e) {
        return '';
    }
}

function decodeItemFromURL(param) {
    if (!param) return null;
    try {
        const jsonStr = decodeURIComponent(escape(atob(decodeURIComponent(param))));
        const obj = JSON.parse(jsonStr);
        if (obj && obj.a && obj.m) {
            return {
                title: obj.t || 'Direct Link Portal',
                btnText: obj.b || 'Go Video',
                adLink: obj.a,
                mainLink: obj.m,
                theme: obj.c || 'crimson'
            };
        }
    } catch (e) {
        console.error('Error decoding item from URL:', e);
    }
    return null;
}

function getShareableURL(item) {
    const origin = window.location.origin + window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/'));
    const dataStr = encodeItemToURL(item);
    return `${origin}/view?id=${item.id || 'page'}&data=${dataStr}`;
}

// Generate standalone HTML template code like new.html
function generateStandaloneHTMLCode(pageTitle, btnText, adLink, mainLink, btnTheme = 'crimson') {
    const themeColors = {
        crimson: { bg: '#ef4444', hover: '#dc2626' },
        indigo: { bg: '#6366f1', hover: '#4f46e5' },
        cyan: { bg: '#06b6d4', hover: '#0891b2' },
        emerald: { bg: '#10b981', hover: '#059669' }
    };
    const color = themeColors[btnTheme] || themeColors.crimson;

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHTML(pageTitle)}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            background: #0b0f19;
            background-image: radial-gradient(circle at center, #1e293b 0%, #0b0f19 100%);
            font-family: 'Outfit', sans-serif;
            color: #ffffff;
        }
        .card {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 3rem 2rem;
            border-radius: 24px;
            text-align: center;
            max-width: 440px;
            width: 90%;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }
        h2 { font-size: 1.8rem; margin-bottom: 0.5rem; }
        p { color: #94a3b8; font-size: 0.95rem; margin-bottom: 2rem; }
        button {
            padding: 16px 36px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            border: none;
            border-radius: 12px;
            background: ${color.bg};
            color: white;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 4px 20px ${color.bg}66;
            width: 100%;
        }
        button:hover {
            background: ${color.hover};
            transform: translateY(-2px);
            box-shadow: 0 6px 25px ${color.bg}aa;
        }
    </style>
</head>
<body>

<div class="card">
    <h2>${escapeHTML(pageTitle)}</h2>
    <p>Click the button below to open the destination link and sponsor page.</p>
    <button id="actionBtn">${escapeHTML(btnText)}</button>
</div>

<script>
    function openTwoLinks(adUrl, targetUrl) {
        let adWindow = window.open(adUrl, '_blank');
        let targetWindow = window.open(targetUrl, '_blank');

        if (!adWindow || adWindow.closed || typeof adWindow.closed === 'undefined' || 
            !targetWindow || targetWindow.closed || typeof targetWindow.closed === 'undefined') {
            
            alert("🚫 ඔබගේ බ්‍රව්සරයේ Popup-blocker සක්‍රීය වී ඇති නිසා Video Bot වෙත පිවිසිය නොහැක. කරුණාකර Popup-blocker අක්‍රිය කරන්න.");
        }
    }

    document.getElementById('actionBtn').addEventListener('click', function() {
        let adLink = "${adLink}";
        let mainLink = "${mainLink}";
        
        openTwoLinks(adLink, mainLink);
    });
</script>

</body>
</html>`;
}

// Utility HTML escaper
function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// Database Helpers (Wrapper for DB instance in db.js)
function getStoredLinks() {
    if (window.DB) {
        return DB.links.getAll();
    }
    return [];
}

// Toast notification trigger
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>✨ ${escapeHTML(message)}</span>`;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
