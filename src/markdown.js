// Ajustes al HTML que sale de las lecciones en Markdown.
const hijos = (n, ...tags) => n.children.filter(c => tags.includes(c.tagName));

// En el móvil cada fila se apila, y cada celda muestra el nombre de su columna (data-l)
export const tablas = {
  name: 'tablas',
  element: { filter: ['table'], visit(tabla, ctx) {
    const filas = n => hijos(n, 'tr'), [head] = hijos(tabla, 'thead'), [body] = hijos(tabla, 'tbody');
    const cols = hijos(filas(head)[0], 'th').map(c => ctx.textContent(c));
    ctx.setProperty(tabla, 'className', ['stack']);
    for (const f of filas(body)) hijos(f, 'td').forEach((c, i) => ctx.setProperty(c, 'data-l', cols[i]));
    ctx.wrapNode(tabla, { type: 'element', tagName: 'div', properties: { className: ['scroll'] }, children: [] });
  } },
};

// «25 %» no se parte entre dos líneas
export const porcentajes = {
  name: 'porcentajes',
  text(n, ctx) { if (/\d %/.test(n.value)) ctx.setField(n, 'value', n.value.replace(/(\d) %/g, '$1\u00a0%')); },
};
