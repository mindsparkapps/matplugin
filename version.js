// Versión de MathViz: se muestra en el extremo derecho de la barra superior (visible también dentro de
// la ventana de ZenBan). Súbela en cada cambio que publiques, junto con los ?v= de index.html.
// 1.0 plugin de ZenBan · 1.1 lección lineal y afín · 1.2 desafíos al azar con historial, notas y progreso
// 1.3 versión a la derecha, progreso siempre visible y archivos con ?v= (sin copias viejas en caché)
// 1.4 página de inicio, ruta arriba y lecciones por capítulos (menú lateral, portada, Anterior / Siguiente)
// 1.5 el progreso dentro de ZenBan no se pierde (espera el estado guardado y guarda al cerrar)
// 1.6 tocar la gráfica marca el punto con líneas a los ejes, cortes con los ejes con sus propios controles, menú con scroll
// 1.7 lección del teorema de Pitágoras, tabla que se pinta con el punto tocado, ejemplo en "Cada parte"
// 1.8 el gráfico 3D no se dibuja en el inicio ni en una lección (más fluido en el celular)
// 1.9 tema claro (auto / claro / oscuro) y estilo propio o de ZenBan, como TablaQuiz y MemoSpark
// 2.0 tarjetas con gráficos, desafíos que rotan en otro orden con más problemas, link a la lección desde los fallos y lección de proporción inversa y función racional
// 2.1 las tarjetas giran al responder y muestran la respuesta en el reverso
window.MATHVIZ_VERSION = '2.2';
(function () {
  const header = document.getElementById('app-header');
  if (!header) return;
  const badge = document.createElement('span');
  badge.className = 'app-version';
  badge.id = 'app-version';
  badge.title = `MathViz versión ${window.MATHVIZ_VERSION}`;
  badge.textContent = `v${window.MATHVIZ_VERSION}`;
  header.appendChild(badge);
})();
