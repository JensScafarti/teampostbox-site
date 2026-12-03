// Kopfleiste zum Wechseln zwischen den Projekten. Neues Projekt = eine neue Zeile; das neueste steht immer vorne.
(() => {
  const PROJEKTE = [
    { datum: '2026-11-16', name: 'Nie wieder ist jetzt', seite: 'index.html' },
    { datum: '2026-12-03', name: 'Letis Bio-Lernseite', seite: 'bio.html' },
  ].sort((a, b) => b.datum.localeCompare(a.datum));
  const datei = location.pathname.split('/').pop().replace('ansehen', 'index') || 'index.html';
  // Die nackte Adresse (teampostbox.com) öffnet immer das neueste Projekt.
  if (location.pathname === '/' && !location.hash && PROJEKTE[0].seite !== 'index.html') return location.replace(PROJEKTE[0].seite);
  // Beim Doppelklick auf dem PC heißt die Präsentation "ansehen.html".
  const adresse = seite => seite === 'index.html' && location.protocol === 'file:' ? 'ansehen.html' : seite;
  const leiste = document.createElement('header');
  leiste.className = 'projekte';
  leiste.innerHTML = `<style>
    .projekte { display: flex; gap: 8px; align-items: center; overflow-x: auto; scrollbar-width: none; background: #0E1014; border-bottom: 1px solid #2E343E;
      padding: calc(8px + env(safe-area-inset-top, 0px)) 16px 8px; font: 600 14px/1.4 'Inter', 'Segoe UI', Arial, sans-serif; }
    .projekte a { color: #A9AFB9; text-decoration: none; white-space: nowrap; padding: 6px 14px; border: 1px solid #2E343E; border-radius: 999px; }
    .projekte a[aria-current] { color: #15171B; background: #E3B341; border-color: #E3B341; }
    .projekte .impressum { margin-left: auto; border: 0; font-weight: 400; }
    /* Folie 1 der Präsentation rastet ganz oben ein, sonst springt sie beim Laden über die Leiste. */
    #f1 { scroll-margin-top: 200px; }
    @media (max-width: 520px) { .projekte { gap: 4px; padding-inline: 8px; font-size: 12.5px; } .projekte a { padding-inline: 9px; } }
    @media print { .projekte { display: none; } }
  </style>` + PROJEKTE.map(p => `<a href="${adresse(p.seite)}"${p.seite === datei ? ' aria-current="page"' : ''}>${p.name}</a>`).join('')
    + '<a class="impressum" href="impressum.html">Impressum</a>';
  addEventListener('DOMContentLoaded', () => document.body.before(leiste));
})();
