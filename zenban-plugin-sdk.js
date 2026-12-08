// ===== ZenBan Plugin SDK =====
// Para que una app web funcione como plugin de ZenBan (un objeto del lienzo):
// 1. Publica junto a la app un archivo zenban-plugin.json:
//      { "name": "Mi plugin", "icon": "🧩", "description": "…", "entry": "index.html", "width": 640, "height": 420 }
//    "icon" puede ser un emoji o la dirección de una imagen.
// 2. Incluye este archivo en la app y usa:
//      ZenBanPlugin.onInit(({ state, theme, readOnly }) => { … restaurar el estado … });
//      ZenBanPlugin.setState({ … });   // se guarda dentro del objeto y se sincroniza con Drive
//      ZenBanPlugin.setTitle('Título'); // título de la ventana
//      ZenBanPlugin.maximize();         // abrir a pantalla completa
//      ZenBanPlugin.onView(({ scale }) => { … }); // zoom con que se ve (para agrandar el texto de lejos)
//      ZenBanPlugin.setBarButton('🎨 ZenBan', 'Cambiar estilo'); ZenBanPlugin.onBarClick(() => { … }); // botón en la barra de la ventana
// Fuera de ZenBan (abierta directamente) la app funciona igual: onInit no se llama y setState no hace nada.
// Esc dentro del plugin también sale de la pantalla completa.
(function () {
  const inZenBan = window.parent && window.parent !== window;
  const listeners = [];
  const barListeners = [];
  const backListeners = [];
  let initData = null;
  const viewListeners = [];
  let viewScale = null;
  const send = (msg) => { if (inZenBan) window.parent.postMessage(msg, '*'); };

  window.addEventListener('message', (e) => {
    if (e.source !== window.parent) return;
    const msg = e.data;
    if (msg && msg.type === 'zenban:view') { viewScale = Number(msg.scale) || 1; viewListeners.forEach(fn => { try { fn({ scale: viewScale }); } catch (err) { console.error(err); } }); return; }
    if (msg && msg.type === 'zenban:ping') { send({ type: 'zenban:pong' }); return; }
    if (msg && msg.type === 'zenban:back') {
      let handled = false;
      backListeners.forEach(fn => { try { if (fn() === true) handled = true; } catch (err) { console.error(err); } });
      send({ type: 'zenban:backReply', handled });
      return;
    }
    if (msg && msg.type === 'zenban:barClick') { barListeners.forEach(fn => { try { fn(); } catch (err) { console.error(err); } }); return; }
    if (!msg || msg.type !== 'zenban:init') return;
    // nivel: permiso del usuario en el espacio compartido ('edit' | 'create' | 'view'); lo usan los plugins para dar modos (p. ej. profe / alumno)
    initData = { state: msg.state, theme: msg.theme, readOnly: !!msg.readOnly, id: msg.id, nivel: msg.nivel || null, email: msg.email || '', miembros: Array.isArray(msg.miembros) ? msg.miembros : [] };
    listeners.forEach(fn => { try { fn(initData); } catch (err) { console.error(err); } });
  });

  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') send({ type: 'zenban:exitMaximize' }); });

  window.ZenBanPlugin = {
    inZenBan,
    onInit(fn) {
      listeners.push(fn);
      if (initData) fn(initData);
    },
    setState(state) { send({ type: 'zenban:setState', state }); },
    setTitle(title) { send({ type: 'zenban:setTitle', title: String(title || '') }); },
    // Botón en la barra de la ventana, junto a ⟳ (texto corto, p. ej. '🎨 ZenBan'); label vacío lo quita
    setBarButton(label, title) { send({ type: 'zenban:setBarButton', label: String(label || ''), title: String(title || '') }); },
    onBarClick(fn) { barListeners.push(fn); },
    // Botón Atrás del celular dentro del plugin: fn() devuelve true si volvió a una vista anterior (cerró un
    // diálogo, etc.); si ninguno lo atiende, ZenBan pregunta si se quiere salir del plugin
    onBack(fn) { backListeners.push(fn); },
    // Escala con que se ve el plugin en pantalla (zoom del lienzo; 1 si está maximizado). Sirve para
    // agrandar el contenido cuando se ve de lejos: onView(({ scale }) => { … })
    onView(fn) { viewListeners.push(fn); if (viewScale !== null) fn({ scale: viewScale }); },
    maximize() { send({ type: 'zenban:maximize' }); },
    exitMaximize() { send({ type: 'zenban:exitMaximize' }); }
  };
  send({ type: 'zenban:ready' });
})();
