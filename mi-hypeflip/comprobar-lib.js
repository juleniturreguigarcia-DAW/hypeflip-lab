// Utilidades compartidas por comprobar-paso*.html (no hace falta tocarlas).
// Todo lo interno va dentro de una función para no chocar con tus nombres globales.
const { linea, lanza, caso, falta, requiere, resumen, fHoy, fHace, fDia } = (() => {
  const out = document.getElementById('out');
  let total = 0, fallos = 0;
  const faltan = [];
  const linea = (ok, m, opcional = false) => {
    const d = document.createElement('div');
    d.className = ok ? 'okc' : (opcional ? 'muted' : 'err');
    d.textContent = (ok ? '✔ ' : opcional ? '○ (opcional) ' : '✖ ') + m;
    if (!opcional) { total++; if (!ok) fallos++; }
    out.append(d);
  };
  const lanza = f => { try { f(); return false; } catch (e) { return e instanceof Error; } };
  const caso = (m, f, opcional = false) => {
    try { linea(!!f(), m, opcional); } catch (e) { linea(false, m + ' → ' + e.message, opcional); }
  };
  const fHoy = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const fHace = n => { const d = fHoy(); d.setDate(d.getDate() - n); return d; };
  const fDia = (y, m, d) => new Date(y, m - 1, d);
  const falta = ruta => faltan.push(ruta);
  const requiere = nombres => {
    faltan.forEach(r => linea(false, 'No encuentro ' + r + ' (créalo dentro de mi-hypeflip/js/)'));
    const no = nombres.filter(n => (0, eval)('typeof ' + n) === 'undefined');
    no.forEach(n => linea(false, 'Falta definir ' + n + ' (clase/constante global)'));
    return !faltan.length && !no.length;
  };
  const resumen = () => {
    const d = document.createElement('h3');
    d.textContent = fallos ? `${total - fallos}/${total} pruebas OK — te faltan ${fallos}` : `🎉 ${total}/${total} pruebas OK`;
    d.className = fallos ? 'err' : 'okc';
    out.prepend(d);
  };
  return { linea, lanza, caso, falta, requiere, resumen, fHoy, fHace, fDia };
})();
