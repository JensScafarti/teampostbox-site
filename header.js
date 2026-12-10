// Keine Projektleiste mehr (Papa, 10.12.2026): Gewechselt wird über die Startseite (app.html) mit „← Start".
(() => {
  // Die nackte Adresse (teampostbox.com) öffnet die Startseite mit allen Projekten.
  if (location.pathname === '/' && !location.hash) return location.replace('app.html');
  // Innerhalb der Startseite gibt es dort schon „← Start" und das Impressum.
  if (window.top !== window) return;
  // Direkt geöffnet (z. B. geteilter Link): nur ein kleiner Knopf zurück zur Startseite.
  const knopf = document.createElement('a');
  knopf.href = 'app.html';
  knopf.textContent = '← Start';
  knopf.style.cssText = "position:fixed;z-index:9999;left:calc(10px + env(safe-area-inset-left,0px));bottom:calc(64px + env(safe-area-inset-bottom,0px));padding:6px 14px;border-radius:999px;background:rgba(14,16,20,.75);color:#fff;font:600 13px/1.4 'Inter','Segoe UI',Arial,sans-serif;text-decoration:none";
  addEventListener('DOMContentLoaded', () => document.body.append(knopf));
  addEventListener('beforeprint', () => (knopf.style.display = 'none'));
  addEventListener('afterprint', () => (knopf.style.display = ''));
})();
