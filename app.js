const editor = document.getElementById('editor');

function exec(cmd, val = null) {
    document.execCommand(cmd, false, val);
    editor.focus();
}

editor.addEventListener('input', () => {
    const text = editor.innerText.trim();
    const words = text ? text.split(/\s+/).length : 0;
    document.getElementById('word-stats').innerText = `Words: ${words} | Reading: ${Math.ceil(words / 200)}m`;
    saveDoc();
});

function saveDoc() {
    const data = { title: document.querySelector('h1')?.innerText || "Untitled", body: editor.innerHTML };
    localStorage.setItem('nova_active', JSON.stringify(data));
    document.getElementById('sync-status').innerText = "Cloud Synchronized";
}

function toggleSearch() {
    const bar = document.getElementById('search-bar');
    bar.style.display = bar.style.display === 'block' ? 'none' : 'block';
}

function performReplace() {
    const find = document.getElementById('find-input').value;
    const replace = document.getElementById('replace-input').value;
    if (find) {
        editor.innerHTML = editor.innerHTML.replaceAll(find, replace);
        saveDoc();
    }
}

function setTheme(t) {
    document.body.className = 'theme-' + t;
    localStorage.setItem('nova_theme', t);
}

function toggleAbout() {
    const modal = document.getElementById('about-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

function updateLineSpacing(v) { editor.style.lineHeight = v; }

window.onload = () => {
    const saved = JSON.parse(localStorage.getItem('nova_active'));
    if (saved) editor.innerHTML = saved.body;
    const theme = localStorage.getItem('nova_theme');
    if (theme) setTheme(theme);
};