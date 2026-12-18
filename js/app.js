/* Registro de cambios · Punto Kuale
   Lee los archivos de texto (Markdown) de la carpeta raíz y arma el sitio.
   No es necesario tocar este archivo para agregar cambios: edita cambios.md */
(function () {
  'use strict';

  var MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var TIPOS = { nuevo: 'Nuevo', mejora: 'Mejora', correccion: 'Corrección', aviso: 'Aviso' };
  var ESTADOS = { produccion: 'En producción', desplegar: 'Por desplegar' };
  var ESTADOS_AYUDA = { produccion: 'Este cambio ya está en vivo en puntokuale.mx.', desplegar: 'Este cambio ya está listo, pero todavía no se publica en puntokuale.mx.' };
  var ARCHIVOS = { inicio: 'inicio.md', glosario: 'glosario.md', modulos: 'modulos.md', cambios: 'cambios.md' };

  var D = { inicio: '', glosario: '', modulos: [], entradas: [] };
  var filtro = { tipo: '', modulo: '', estado: '' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- utilidades ---------- */
  function norm(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fechaLarga(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
    if (!m) return iso || 'Sin fecha';
    return parseInt(m[3], 10) + ' de ' + MESES[parseInt(m[2], 10) - 1] + ' de ' + m[1];
  }
  function mesAnio(iso) {
    var m = /^(\d{4})-(\d{2})/.exec(iso || '');
    if (!m) return 'Sin fecha';
    var n = MESES[parseInt(m[2], 10) - 1];
    return n.charAt(0).toUpperCase() + n.slice(1) + ' ' + m[1];
  }
  function urlSegura(u) { return /^(https?:|mailto:|#|\.{0,2}\/|[\w\-%.\/ ]+$)/i.test(u.trim()) ? u.trim() : '#'; }

  /* ---------- Markdown sencillo ---------- */
  function inline(t) {
    t = esc(t);
    var codes = [];
    t = t.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    t = t.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, function (_, a, s) { return '<img src="' + urlSegura(s) + '" alt="' + a + '">'; });
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, a, h) {
      var ext = /^https?:/i.test(h) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + urlSegura(h) + '"' + ext + '>' + a + '</a>';
    });
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
    t = t.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + codes[i] + '</code>'; });
    return t;
  }

  function md(src, usados) {
    usados = usados || {};
    var lines = String(src || '').replace(/\r/g, '').split('\n'), out = [], i = 0;
    function id(t) { var b = slug(t.replace(/<[^>]+>/g, '')) || 'seccion', n = b, k = 2; while (usados[n]) n = b + '-' + k++; usados[n] = 1; return n; }
    while (i < lines.length) {
      var l = lines[i], m;
      if (/^\s*$/.test(l)) { i++; continue; }
      if (/^```/.test(l)) {
        var code = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
        i++; out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); continue;
      }
      if ((m = /^(#{1,4})\s+(.*)$/.exec(l))) {
        var n = m[1].length, h = inline(m[2]);
        out.push('<h' + n + ' id="' + id(m[2]) + '">' + h + '</h' + n + '>'); i++; continue;
      }
      if (/^(-{3,}|\*{3,})\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
      if (/^>\s?/.test(l)) {
        var q = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ''));
        out.push('<blockquote>' + md(q.join('\n'), {}) + '</blockquote>'); continue;
      }
      if (/^\s*[-*]\s+/.test(l) || /^\s*\d+[.)]\s+/.test(l)) {
        var ord = /^\s*\d+[.)]\s+/.test(l), it = [];
        while (i < lines.length && (/^\s*[-*]\s+/.test(lines[i]) || /^\s*\d+[.)]\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && it.length))) {
          if (/^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+[.)])\s+/.test(lines[i])) it[it.length - 1] += ' ' + lines[i].trim();
          else it.push(lines[i].replace(/^\s*([-*]|\d+[.)])\s+/, ''));
          i++;
        }
        out.push('<' + (ord ? 'ol' : 'ul') + '>' + it.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</' + (ord ? 'ol' : 'ul') + '>'); continue;
      }
      var p = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,4}\s|```|>|\s*[-*]\s+|\s*\d+[.)]\s+)/.test(lines[i])) p.push(lines[i++]);
      out.push('<p>' + inline(p.join(' ')) + '</p>');
    }
    return out.join('\n');
  }

  /* ---------- lectura de los archivos de datos ---------- */
  function secciones(src) {
    var partes = [], cur = null;
    String(src || '').replace(/\r/g, '').split('\n').forEach(function (l) {
      var m = /^##\s+(.+?)\s*$/.exec(l);
      if (m) { cur = { titulo: m[1], lineas: [] }; partes.push(cur); }
      else if (cur) cur.lineas.push(l);
    });
    return partes;
  }
  function metaYCuerpo(lineas) {
    var meta = {}, i = 0, caps = [];
    while (i < lineas.length && /^\s*$/.test(lineas[i])) i++;
    while (i < lineas.length) {
      var m = /^\s*[-*]\s*([A-Za-zÁÉÍÓÚáéíóúñÑ]+)\s*:\s*(.*)$/.exec(lineas[i]);
      if (!m) break;
      var k = norm(m[1]);
      if (k === 'captura' || k === 'imagen') caps.push(m[2]); else meta[k] = m[2].trim();
      i++;
    }
    return { meta: meta, caps: caps, cuerpo: lineas.slice(i).join('\n').trim() };
  }
  function parseModulos(src) {
    return secciones(src).map(function (s) {
      var r = metaYCuerpo(s.lineas);
      return { nombre: s.titulo, slug: slug(s.titulo), resumen: r.meta.resumen || '', cuerpo: r.cuerpo };
    });
  }
  function parseCambios(src) {
    return secciones(src).filter(function (s) { return !/^(plantilla|formato)/i.test(s.titulo); }).map(function (s, n) {
      var r = metaYCuerpo(s.lineas), meta = r.meta;
      var tipoK = norm(meta.tipo || 'mejora'); if (!TIPOS[tipoK]) tipoK = 'mejora';
      var fecha = (meta.fecha || '').trim();
      var en = norm(meta.estado || ''), estado = /produccion|vivo/.test(en) ? 'produccion' : (/desplegar|pendiente/.test(en) ? 'desplegar' : '');
      return {
        id: (fecha || 'sf') + '-' + (slug(s.titulo) || n),
        titulo: s.titulo, fecha: fecha, modulo: meta.modulo || 'General', moduloSlug: slug(meta.modulo || 'General'),
        tipo: tipoK, estado: estado, version: meta.version || '', ejemplo: /^(si|sí|true|1|x)$/i.test(norm(meta.ejemplo || '')),
        cuerpo: r.cuerpo,
        capturas: r.caps.map(function (c) { var p = c.split('|'); return { src: p[0].trim(), pie: (p[1] || '').trim() }; })
      };
    }).sort(function (a, b) { return (b.fecha || '').localeCompare(a.fecha || ''); });
  }

  function cargar(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(url + ' (' + r.status + ')');
      return r.text();
    });
  }

  /* ---------- helpers de datos ---------- */
  function modulosTodos() {
    var lista = D.modulos.slice(), vistos = {};
    lista.forEach(function (m) { vistos[m.slug] = 1; });
    D.entradas.forEach(function (e) {
      if (!vistos[e.moduloSlug]) { vistos[e.moduloSlug] = 1; lista.push({ nombre: e.modulo, slug: e.moduloSlug, resumen: '', cuerpo: '' }); }
    });
    return lista;
  }
  function entradasDe(slugMod) { return D.entradas.filter(function (e) { return e.moduloSlug === slugMod; }); }
  function nombreModulo(s) { var m = modulosTodos().filter(function (x) { return x.slug === s; })[0]; return m ? m.nombre : s; }

  /* ---------- vistas ---------- */
  function htmlEntrada(e, mostrarModulo) {
    var caps = e.capturas.map(function (c) {
      return '<figure class="captura"><img loading="lazy" src="' + esc(c.src) + '" alt="' + esc(c.pie || e.titulo) + '" data-pie="' + esc(c.pie) + '">' +
        '<figcaption><span class="estado">Estado actual</span>' + inline(c.pie || '') + '</figcaption></figure>';
    }).join('');
    return '<article class="entrada" id="' + esc(e.id) + '">' +
      '<h3 id="t-' + esc(e.id) + '">' + inline(e.titulo) + '<a class="ancla" href="#/registro/' + esc(e.id) + '" title="Enlace a este cambio">#</a></h3>' +
      '<div class="meta"><span class="tag t-' + e.tipo + '">' + TIPOS[e.tipo] + '</span>' +
      (e.estado ? '<span class="estado-tag e-' + e.estado + '" title="' + ESTADOS_AYUDA[e.estado] + '">' + ESTADOS[e.estado] + '</span>' : '') +
      (mostrarModulo ? '<a class="chip-mod" href="#/modulo/' + e.moduloSlug + '">' + esc(e.modulo) + '</a>' : '') +
      '<time datetime="' + esc(e.fecha) + '">' + fechaLarga(e.fecha) + '</time>' +
      (e.version ? '<span class="version">v' + esc(e.version.replace(/^v/i, '')) + '</span>' : '') +
      (e.ejemplo ? '<span class="ejemplo" title="Contenido de ejemplo: reemplázalo con datos reales">Ejemplo</span>' : '') +
      '</div><div class="cuerpo">' + md(e.cuerpo, {}).replace(/<h[1-4]/g, '<h5').replace(/<\/h[1-4]>/g, '</h5>') + '</div>' + caps + '</article>';
  }

  function vistaInicio() {
    var intro = D.inicio.split(/^##\s/m)[0];
    var mods = modulosTodos(), ult = D.entradas.slice(0, 4);
    var pend = D.entradas.filter(function (e) { return e.estado === 'desplegar'; });
    var prod = D.entradas.filter(function (e) { return e.estado === 'produccion'; }).length;
    var ultima = D.entradas.length ? fechaLarga(D.entradas[0].fecha).replace(/ de (\w{3})\w* de (\d{4})$/, ' $1 $2') : '—';
    var html = '<section class="hero zona-glass">' + md(intro, {}) +
      '<div class="stats">' +
      '<div class="stat"><b>' + D.entradas.length + '</b><span>cambios registrados</span></div>' +
      '<div class="stat"><b>' + prod + '</b><span>ya en producción</span></div>' +
      '<div class="stat"><b>' + pend.length + '</b><span>por desplegar</span></div>' +
      '<div class="stat"><b class="chico">' + ultima + '</b><span>última actualización</span></div></div></section>';
    if (pend.length) {
      html += '<h2 id="por-desplegar">Próximamente en producción</h2><p class="sec-sub">Ya están hechos, pero todavía no se publican en puntokuale.mx.</p><div class="pend-list">' +
        pend.map(function (e) {
          return '<a class="pend" href="#/registro/' + e.id + '"><span class="pend-t">' + inline(e.titulo) + '</span><span class="pend-m">' + esc(e.modulo) + ' · ' + fechaLarga(e.fecha) + '</span></a>';
        }).join('') + '</div>';
    }
    html += '<div class="zona-glass"><h2 id="ultimas-actualizaciones">Últimas actualizaciones</h2><div class="entradas">' + ult.map(function (e) { return htmlEntrada(e, true); }).join('') + '</div>' +
      '<a class="mas-link" href="#/registro">Ver el registro completo →</a></div>' +
      '<h2 id="modulos">Módulos</h2><p class="sec-sub">Cada módulo es un área del sistema. Entra para ver solo su historial.</p><div class="mod-grid">' + mods.map(function (m) {
        var n = entradasDe(m.slug).length;
        return '<a class="mod-card' + (n ? '' : ' vacia') + '" href="#/modulo/' + m.slug + '"><b>' + esc(m.nombre) + '</b><p>' + esc(m.resumen || 'Cambios del módulo ' + m.nombre + '.') + '</p><small>' + (n ? n + (n === 1 ? ' cambio' : ' cambios') : 'Sin cambios aún') + '</small></a>';
      }).join('') + '</div>' +
      '<h2 id="como-leer">Cómo leer este sitio</h2><div class="guia-grid">' +
      '<div class="guia-card"><h4>Estado</h4><p><span class="estado-tag e-produccion">En producción</span> Ya está en vivo, puedes usarlo hoy.</p><p><span class="estado-tag e-desplegar">Por desplegar</span> Está listo, pero aún no se publica.</p></div>' +
      '<div class="guia-card"><h4>Tipo de cambio</h4><p><span class="tag t-nuevo">Nuevo</span> Algo que no existía.</p><p><span class="tag t-mejora">Mejora</span> Un ajuste a algo existente.</p><p><span class="tag t-correccion">Corrección</span> Un error arreglado.</p><p><span class="tag t-aviso">Aviso</span> Información sin cambio técnico.</p></div>' +
      '<div class="guia-card"><h4>¿Una palabra rara?</h4><p>Consulta el <a href="#/glosario">Glosario</a>: explica los términos sin tecnicismos.</p><h4 style="margin-top:14px">Buscar</h4><p>Presiona <kbd>Ctrl K</kbd> o usa el buscador de arriba.</p></div></div>';
    return html;
  }

  function filtrada() {
    return D.entradas.filter(function (e) { return (!filtro.tipo || e.tipo === filtro.tipo) && (!filtro.modulo || e.moduloSlug === filtro.modulo) && (!filtro.estado || e.estado === filtro.estado); });
  }
  function barraFiltros() {
    var seg = function (items, clave) {
      return '<div class="seg" role="group">' + items.map(function (it) {
        return '<button class="' + (filtro[clave] === it[0] ? 'on' : '') + (clave === 'estado' && it[0] ? ' s-' + it[0] : '') + '" data-f="' + clave + '" data-v="' + esc(it[0]) + '">' + esc(it[1]) + '</button>';
      }).join('') + '</div>';
    };
    var tipos = [['', 'Todos']].concat(Object.keys(TIPOS).map(function (k) { return [k, TIPOS[k]]; }));
    var estados = [['', 'Todos'], ['produccion', 'En producción'], ['desplegar', 'Por desplegar']];
    var opts = '<option value="">Todos los módulos</option>' + modulosTodos().map(function (m) { return '<option value="' + m.slug + '"' + (filtro.modulo === m.slug ? ' selected' : '') + '>' + esc(m.nombre) + '</option>'; }).join('');
    return '<div class="fbar"><div class="fgrp"><span class="et">Estado</span>' + seg(estados, 'estado') + '</div>' +
      '<div class="fgrp"><label class="et" for="f-modulo">Módulo</label><div class="selwrap"><select id="f-modulo">' + opts + '</select></div></div>' +
      '<div class="fgrp fg-tipo"><span class="et">Tipo</span>' + seg(tipos, 'tipo') + '</div>' +
      '<div class="fres"><span id="f-cuenta"></span><button class="limpiar" id="f-limpiar" type="button">Limpiar filtros</button></div></div>';
  }
  function listaRegistro() {
    var lista = filtrada();
    if (!lista.length) return '<div class="vacio">No hay cambios con esos filtros.</div>';
    var html = '', mes = '';
    lista.forEach(function (e) {
      var mm = mesAnio(e.fecha);
      if (mm !== mes) { if (mes) html += '</div>'; mes = mm; html += '<h2 id="m-' + slug(mm) + '">' + mm + '</h2><div class="entradas">'; }
      html += htmlEntrada(e, true);
    });
    return html + '</div>';
  }
  function refrescarLista() {
    $('#lista-registro').innerHTML = listaRegistro();
    var n = filtrada().length, hay = filtro.tipo || filtro.modulo || filtro.estado;
    $('#f-cuenta').textContent = n + (n === 1 ? ' cambio' : ' cambios');
    $('#f-limpiar').hidden = !hay;
    renderToc();
  }
  function vistaRegistro() {
    return '<h1>Registro de cambios</h1>' +
      '<p class="lead">Todo lo que se ha actualizado en puntokuale.mx, del más reciente al más antiguo. Las capturas muestran el estado actual, ya con el cambio hecho.</p>' +
      barraFiltros() + '<div id="lista-registro">' + listaRegistro() + '</div>';
  }

  function vistaModulo(s) {
    var m = modulosTodos().filter(function (x) { return x.slug === s; })[0];
    if (!m) return vistaNoEncontrada();
    var es = entradasDe(s);
    return '<p class="crumb"><a href="#/">Inicio</a> / Módulos</p><h1>' + esc(m.nombre) + '</h1>' +
      (m.resumen ? '<p class="lead">' + inline(m.resumen) + '</p>' : '') + md(m.cuerpo, {}) +
      '<h2 id="historial">Historial de cambios</h2>' +
      (es.length ? '<div class="entradas">' + es.map(function (e) { return htmlEntrada(e, false); }).join('') + '</div>' : '<div class="vacio">Todavía no hay cambios registrados para este módulo.</div>');
  }
  function terminosGlosario() {
    var s = String(D.glosario || '').replace(/\r/g, ''), i = s.search(/^##\s/m);
    var intro = i < 0 ? s : s.slice(0, i);
    var t = secciones(s).sort(function (a, b) { return norm(a.titulo).localeCompare(norm(b.titulo), 'es'); });
    return { intro: intro.replace(/^#\s+.*$/m, '').trim(), terminos: t };
  }
  function vistaGlosario() {
    var g = terminosGlosario(), grupos = {}, letras = [];
    g.terminos.forEach(function (t) {
      var l = norm(t.titulo).charAt(0).toUpperCase();
      if (!grupos[l]) { grupos[l] = []; letras.push(l); }
      grupos[l].push(t);
    });
    return '<h1>Glosario</h1>' + (g.intro ? '<p class="lead">' + inline(g.intro) + '</p>' : '') +
      '<div class="gl-tools"><div class="gl-buscar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="g-filtro" type="search" placeholder="Filtrar términos…" autocomplete="off"></div>' +
      '<div class="gl-letras">' + letras.map(function (l) { return '<a href="#" data-letra="' + l + '">' + l + '</a>'; }).join('') + '</div></div>' +
      '<div id="gl-lista">' + letras.map(function (l) {
        return '<section class="gl-grupo" data-g="' + l + '"><h2 id="letra-' + l.toLowerCase() + '">' + l + '</h2><div class="gl-grid">' +
          grupos[l].map(function (t) { return '<article class="term" id="' + slug(t.titulo) + '"><h3>' + inline(t.titulo) + '</h3>' + md(t.lineas.join('\n'), {}).replace(/<h[1-4]/g, '<h5').replace(/<\/h[1-4]>/g, '</h5>') + '</article>'; }).join('') + '</div></section>';
      }).join('') + '</div><div class="vacio" id="gl-vacio" hidden>Ningún término coincide con tu búsqueda.</div>';
  }
  function vistaNoEncontrada() { return '<h1>Página no encontrada</h1><p><a href="#/">Volver al inicio</a></p>'; }

  /* ---------- navegación lateral ---------- */
  function renderSidebar(ruta) {
    var mods = modulosTodos();
    var a = function (href, txt, n, act) { return '<a href="' + href + '" class="' + (act ? 'activo' : '') + '"><span>' + esc(txt) + '</span>' + (n ? '<span class="n">' + n + '</span>' : '') + '</a>'; };
    $('#sidebar').innerHTML =
      '<h4>General</h4>' + a('#/', 'Últimas actualizaciones', null, ruta[0] === '') + a('#/registro', 'Registro de cambios', D.entradas.length, ruta[0] === 'registro') +
      '<h4>Módulos</h4>' + mods.map(function (m) { return a('#/modulo/' + m.slug, m.nombre, entradasDe(m.slug).length, ruta[0] === 'modulo' && ruta[1] === m.slug); }).join('') +
      '<h4>Referencia</h4>' + a('#/glosario', 'Glosario', null, ruta[0] === 'glosario') +
      '<a class="side-cta" href="https://puntokuale.mx" target="_blank" rel="noopener">Ir a puntokuale.mx</a>';
  }

  /* ---------- tabla "En esta página" ---------- */
  var spyHandler = null;
  function renderToc() {
    var hs = $$('#contenido h2, #contenido .entrada > h3');
    if (spyHandler) window.removeEventListener('scroll', spyHandler);
    if (hs.length < 2) { $('#toc').innerHTML = ''; return; }
    $('#toc').innerHTML = '<h5><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h10M4 18h14"/></svg>En esta página</h5>' +
      hs.map(function (h) {
        var tx = h.cloneNode(true); $$('a', tx).forEach(function (x) { x.remove(); });
        return '<a class="' + h.tagName.toLowerCase() + '" href="#" data-id="' + h.id + '">' + esc(tx.textContent.trim()) + '</a>';
      }).join('');
    var links = $$('#toc a');
    links.forEach(function (a) {
      a.addEventListener('click', function (ev) { ev.preventDefault(); var t = document.getElementById(a.dataset.id); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    });
    spyHandler = function () {
      var act = hs[0];
      hs.forEach(function (h) { if (h.getBoundingClientRect().top < 130) act = h; });
      links.forEach(function (a) { a.classList.toggle('activo', a.dataset.id === act.id); });
    };
    window.addEventListener('scroll', spyHandler, { passive: true }); spyHandler();
  }

  /* ---------- enrutador ---------- */
  function ruta() { return (location.hash || '#/').replace(/^#\/?/, '').split('/').map(decodeURIComponent); }
  function render() {
    var r = ruta(), c = $('#contenido'), html, titulo = 'Registro de cambios';
    if (r[0] === '') { html = vistaInicio(); }
    else if (r[0] === 'registro') { html = vistaRegistro(); titulo = 'Registro de cambios'; }
    else if (r[0] === 'modulo') { html = vistaModulo(r[1]); titulo = nombreModulo(r[1]); }
    else if (r[0] === 'glosario') { html = vistaGlosario(); titulo = 'Glosario'; }
    else html = vistaNoEncontrada();
    c.innerHTML = html;
    document.title = (titulo === 'Registro de cambios' ? '' : titulo + ' · ') + 'Registro de cambios · Punto Kuale';
    renderSidebar(r); renderToc(); if (r[0] === 'registro') { var fc = $('#f-cuenta'); if (fc) { var nn = filtrada().length; fc.textContent = nn + (nn === 1 ? ' cambio' : ' cambios'); $('#f-limpiar').hidden = !(filtro.tipo || filtro.modulo || filtro.estado); } }
    document.body.classList.remove('menu-abierto');
    var objetivo = (r[0] === 'registro' || r[0] === 'glosario') && r[1] ? document.getElementById(r[1]) : null;
    if (objetivo) {
      setTimeout(function () { objetivo.scrollIntoView({ block: 'start' }); objetivo.classList.add('resaltada'); setTimeout(function () { objetivo.classList.remove('resaltada'); }, 2200); }, 60);
    } else window.scrollTo(0, 0);
    if (r[0] === 'registro' && r[1] && !objetivo) filtro = { tipo: '', modulo: '', estado: '' };
  }

  /* ---------- buscador ---------- */
  var indice = [], seleccion = 0, resultadosActuales = [];
  function plano(h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent; }
  function armarIndice() {
    indice = [];
    D.entradas.forEach(function (e) {
      var texto = plano(md(e.cuerpo, {})) + ' ' + e.capturas.map(function (c) { return c.pie; }).join(' ');
      indice.push({ grupo: 'Cambios', titulo: e.titulo, texto: texto, extra: e.modulo + ' · ' + TIPOS[e.tipo] + ' · ' + fechaLarga(e.fecha), href: '#/registro/' + e.id, hay: ' ' + norm([e.titulo, e.modulo, TIPOS[e.tipo], e.estado ? ESTADOS[e.estado] : '', e.fecha, fechaLarga(e.fecha), e.version, texto].join(' ')).replace(/[^a-z0-9]+/g, ' ') });
    });
    modulosTodos().forEach(function (m) {
      var texto = m.resumen + ' ' + plano(md(m.cuerpo, {}));
      indice.push({ grupo: 'Módulos', titulo: m.nombre, texto: texto, extra: entradasDe(m.slug).length + (entradasDe(m.slug).length === 1 ? ' cambio' : ' cambios'), href: '#/modulo/' + m.slug, hay: ' ' + norm(m.nombre + ' ' + texto).replace(/[^a-z0-9]+/g, ' ') });
    });
    terminosGlosario().terminos.forEach(function (t) {
      var tx = plano(md(t.lineas.join('\n'), {}));
      indice.push({ grupo: 'Glosario', titulo: t.titulo, texto: tx, extra: 'Glosario', href: '#/glosario/' + slug(t.titulo), hay: ' ' + norm(t.titulo + ' ' + tx).replace(/[^a-z0-9]+/g, ' ') });
    });
  }
  function resaltar(texto, tokens) {
    var t = esc(texto);
    tokens.forEach(function (tk) {
      if (!tk) return;
      var re = new RegExp('(' + tk.split('').map(function (ch) { return ch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('') + ')', 'ig');
      t = t.replace(re, '<mark>$1</mark>');
    });
    return t;
  }
  function fragmento(texto, tokens) {
    var n = norm(texto), pos = -1;
    for (var i = 0; i < tokens.length && pos < 0; i++) pos = n.indexOf(tokens[i]);
    var ini = Math.max(0, pos - 50), tr = texto.substr(ini, 150).replace(/\s+/g, ' ');
    return (ini > 0 ? '…' : '') + tr + (texto.length > ini + 150 ? '…' : '');
  }
  function buscar(q) {
    var tokens = norm(q).split(/\s+/).filter(Boolean), cont = $('#resultados');
    seleccion = 0;
    if (!tokens.length) {
      resultadosActuales = indice.filter(function (x) { return x.grupo === 'Módulos'; });
      cont.innerHTML = '<div class="res-grupo">Módulos</div>' + resultadosActuales.map(filaRes.bind(null, [])).join('');
      marcarSel(); return;
    }
    resultadosActuales = indice.filter(function (x) { return tokens.every(function (t) { return x.hay.indexOf(' ' + t) > -1; }); })
      .sort(function (a, b) { return (norm(b.titulo).indexOf(tokens[0]) > -1) - (norm(a.titulo).indexOf(tokens[0]) > -1); }).slice(0, 30);
    if (!resultadosActuales.length) { cont.innerHTML = '<div class="res-empty res-vacio">Sin resultados para “' + esc(q) + '”.</div>'; return; }
    var html = '', g = '';
    resultadosActuales.forEach(function (x, i) { if (x.grupo !== g) { g = x.grupo; html += '<div class="res-grupo">' + g + '</div>'; } html += filaRes(tokens, x, i); });
    cont.innerHTML = html; marcarSel();
  }
  function filaRes(tokens, x, i) {
    return '<a class="res" href="' + x.href + '" data-i="' + i + '"><div class="t">' + resaltar(x.titulo, tokens) + '</div>' +
      (tokens.length && x.texto ? '<div class="s">' + resaltar(fragmento(x.texto, tokens), tokens) + '</div>' : (x.texto && !tokens.length ? '<div class="s">' + esc(x.texto.trim().substr(0, 110)) + '</div>' : '')) +
      '<div class="m">' + esc(x.extra) + '</div></a>';
  }
  function marcarSel() {
    $$('#resultados .res').forEach(function (el, i) { el.classList.toggle('sel', i === seleccion); if (i === seleccion) el.scrollIntoView({ block: 'nearest' }); });
  }
  function abrirBusqueda() { $('#modal').hidden = false; var q = $('#q'); q.value = ''; buscar(''); setTimeout(function () { q.focus(); }, 20); }
  function cerrarBusqueda() { $('#modal').hidden = true; }

  /* ---------- arranque ---------- */
  function eventos() {
    window.addEventListener('hashchange', render);
    $('#btn-buscar').addEventListener('click', abrirBusqueda);
    $$('[data-cerrar]').forEach(function (b) { b.addEventListener('click', cerrarBusqueda); });
    $('#q').addEventListener('input', function (e) { buscar(e.target.value); });
    $('#resultados').addEventListener('click', function (e) { if (e.target.closest('.res')) cerrarBusqueda(); });
    document.addEventListener('keydown', function (e) {
      var abierto = !$('#modal').hidden;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abierto ? cerrarBusqueda() : abrirBusqueda(); return; }
      if (e.key === '/' && !abierto && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); abrirBusqueda(); return; }
      if (e.key === 'Escape') { cerrarBusqueda(); $('#lightbox').hidden = true; document.body.classList.remove('menu-abierto'); }
      if (abierto && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        e.preventDefault(); var n = resultadosActuales.length; if (!n) return;
        seleccion = (seleccion + (e.key === 'ArrowDown' ? 1 : -1) + n) % n; marcarSel();
      }
      if (abierto && e.key === 'Enter' && resultadosActuales[seleccion]) { location.hash = resultadosActuales[seleccion].href; cerrarBusqueda(); }
    });
    $('#btn-tema').addEventListener('click', function () {
      var t = document.documentElement.getAttribute('data-tema') === 'oscuro' ? 'claro' : 'oscuro';
      document.documentElement.setAttribute('data-tema', t);
      try { localStorage.setItem('pk-tema', t); } catch (e) {}
    });
    if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      var guardado = null; try { guardado = localStorage.getItem('pk-tema'); } catch (x) {}
      if (!guardado) document.documentElement.setAttribute('data-tema', e.matches ? 'oscuro' : 'claro');
    });
    $('#btn-menu').addEventListener('click', function () { document.body.classList.toggle('menu-abierto'); });
    $('#scrim').addEventListener('click', function () { document.body.classList.remove('menu-abierto'); });
    $('#contenido').addEventListener('click', function (e) {
      var f = e.target.closest('.seg button');
      if (f) { filtro[f.dataset.f] = f.dataset.v; $$('.seg button[data-f="' + f.dataset.f + '"]').forEach(function (p) { p.classList.toggle('on', p === f); }); refrescarLista(); return; }
      if (e.target.closest('#f-limpiar')) { filtro = { tipo: '', modulo: '', estado: '' }; $('#contenido').innerHTML = vistaRegistro(); refrescarLista(); return; }
      var lt = e.target.closest('[data-letra]');
      if (lt) { e.preventDefault(); var h = document.getElementById('letra-' + lt.dataset.letra.toLowerCase()); if (h) h.scrollIntoView({ behavior: 'smooth' }); return; }
      var im = e.target.closest('figure.captura img');
      if (im) { var lb = $('#lightbox'); $('img', lb).src = im.src; $('p', lb).textContent = im.dataset.pie || im.alt; lb.hidden = false; }
    });
    $('#contenido').addEventListener('change', function (e) { if (e.target.id === 'f-modulo') { filtro.modulo = e.target.value; refrescarLista(); } });
    $('#contenido').addEventListener('input', function (e) {
      if (e.target.id !== 'g-filtro') return;
      var q = norm(e.target.value), vis = 0;
      $$('.term').forEach(function (t) { var ok = !q || norm(t.textContent).indexOf(q) > -1; t.hidden = !ok; if (ok) vis++; });
      $$('.gl-grupo').forEach(function (g) { g.hidden = !$$('.term:not([hidden])', g).length; });
      $('#gl-vacio').hidden = vis > 0;
    });
    $('#lightbox').addEventListener('click', function () { this.hidden = true; });
  }

  function arrancar() {
    eventos();
    Promise.all([cargar(ARCHIVOS.inicio), cargar(ARCHIVOS.glosario), cargar(ARCHIVOS.modulos), cargar(ARCHIVOS.cambios)]).then(function (r) {
      D.inicio = r[0]; D.glosario = r[1]; D.modulos = parseModulos(r[2]); D.entradas = parseCambios(r[3]);
      if (D.entradas.some(function (e) { return e.ejemplo; })) {
        var b = $('#banner'); b.hidden = false;
        b.innerHTML = '<strong>Contenido de ejemplo.</strong> Las entradas marcadas como “Ejemplo” son ilustrativas; reemplázalas en <code>cambios.md</code> con datos reales.';
      }
      armarIndice(); render();
    }).catch(function (err) {
      $('#contenido').innerHTML = '<div class="error"><strong>No se pudieron cargar los archivos del sitio.</strong><p>' + esc(err.message) +
        '</p><p>Si abriste <code>index.html</code> con doble clic, el navegador bloquea la lectura de archivos. Usa <code>ver-local.ps1</code> (README, paso 1) o publícalo en GitHub Pages.</p></div>';
    });
  }
  arrancar();
})();
