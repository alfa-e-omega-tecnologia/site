'use strict';
// Keep bookmarks from the previous institutional and donation pages.
(() => {
 const paths = {'apoie':'participar.html#doacoes','doacoes':'legacy.html#doacoes','estudo-diario':'plataforma.html#estudo-diario','parceiros':'legacy.html#parceiros','formacoes':'legacy.html#formacoes','caminho-da-escola':'legacy.html#caminho-da-escola'};
 const name=location.hash.slice(1);
 if (Object.hasOwn(paths,name) && !document.getElementById(name)) location.replace(new URL(paths[name],location.href));
})();
