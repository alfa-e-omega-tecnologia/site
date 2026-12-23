"""Build the Pages artifact without running the retired discovery pipeline."""
from html import escape
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts/biblioteca"))
from run import build_site

output = ROOT / "_site"
build_site(ROOT, output)
# Publish the institution at the root, retain the platform at root-level
# URLs, and keep the original deep content and donation page on legacy.html.
aurora = output / "v49"
if (aurora / "index.html").is_file():
    shutil.copy2(output / "index.html", output / "legacy.html")
    pages = ["index.html", "biblioteca.html", "projetos.html",
             "atlas-solidario.html", "participar.html", "aluno.html", "aluno-acesso.html", "cuide-se.html", "guia-cuidado.html"]
    for source in (aurora / "assets").rglob("*"):
        if not source.is_file() or source.name.startswith("admin-preview"):
            continue
        target = output / "assets" / source.relative_to(aurora / "assets")
        if target.exists() and target.read_bytes() != source.read_bytes():
            raise RuntimeError("Conflito de ativo: " + str(target.relative_to(output)))
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
    for name in pages:
        html = (aurora / name).read_text(encoding="utf-8")
        html = html.replace('href="administracao.html"', 'href="admin/"')
        html = html.replace('href="../aluno/"', 'href="aluno/"')
        html = html.replace("https://plataforma-de-evangelizacao.github.io/site/#doacoes",
                            "legacy.html#doacoes")
        html = html.replace('href="index.html"', 'href="plataforma.html"')
        html = html.replace('href="index.html#', 'href="plataforma.html#')
        if name == "index.html":
            main_opening = '<main id="principal" tabindex="-1">'
            mobile_menu = '<nav aria-label="Navegação pelo celular">'
            if main_opening not in html or mobile_menu not in html:
                raise RuntimeError("Estrutura da abertura da Plataforma não encontrada")
            header_tools = '<div class="header-tools">'
            if header_tools not in html:
                raise RuntimeError("Controles do menu da Plataforma não encontrados")
            institution_return = ('<a class="pge-home-return" href="index.html" id="voltar-instituicao" '
                                  'aria-label="Voltar à Alfa e Ômega" title="Voltar à Alfa e Ômega">'
                                  '<img src="assets/alfa-omega-gelo-32.png" width="23" height="23" alt="">'
                                  '<span>Alfa e Ômega</span></a>')
            html = html.replace(header_tools, header_tools + institution_return, 1)
            style = output / "assets" / "pge-home-orbita.css"
            style_version = hashlib.sha256(style.read_bytes()).hexdigest()[:12]
            html = html.replace('href="assets/pge-home-orbita.css"',
                                'href="assets/pge-home-orbita.css?v=' + style_version + '"', 1)
            html = html.replace(mobile_menu, mobile_menu + '<a href="index.html">Voltar à Alfa e Ômega</a>', 1)
            html = html.replace('<nav aria-label="Informações da plataforma">', '<nav aria-label="Informações da plataforma"><a href="./">Instituição Alfa e Ômega</a>', 1)
            html = html.replace("</head>", '<script defer src="assets/legacy-links.js"></script></head>', 1)
        target = "plataforma.html" if name == "index.html" else name
        (output / target).write_text(html, encoding="utf-8")
    shutil.copy2(ROOT / "deploy" / "index.html", output / "index.html")
    # Publish the corporate showcase separately from the Platform and private business records.
    shutil.copy2(ROOT / "deploy" / "negocios.html", output / "negocios.html")
    for name in ("negocios.css", "negocios.js"):
        shutil.copy2(ROOT / "deploy" / name, output / "assets" / name)
    # Corporate public showcase only; internal CRM and radar are not deployed.
    for name in ("business-en.html", "business-es.html", "loja-digital.html", "ofertas-corporativas.html"):
        shutil.copy2(ROOT / "deploy" / name, output / name)
    shutil.copy2(ROOT / "deploy" / "business-international.js", output / "assets" / "business-international.js")
    # Publish only the explicitly approved synthetic portfolio files.
    portfolio = output / "portfolio"
    portfolio.mkdir(exist_ok=True)
    for name in ("index.html", "pesquisa-b2b.csv", "documentos.csv", "documentos.json", "fonte-documental.txt", "localizacao.csv", "localizacao.json", "matriz-ofertas.csv", "qualidade-dados.csv", "avaliacao-ia.csv", "acessibilidade.csv"):
        shutil.copy2(ROOT / "deploy" / "portfolio" / name, portfolio / name)
    # Use distinct favicons for the Institution and for the Platform.
    icon_files = ("alfa-omega-gelo-16.png", "alfa-omega-gelo-32.png",
                  "alfa-omega-gelo-180.png", "alfa-omega-gelo.ico")
    for name in icon_files:
        shutil.copy2(ROOT / "deploy" / name, output / "assets" / name)
    icon_links = (
        '<link rel="icon" href="assets/alfa-omega-gelo.ico" sizes="16x16 32x32 48x48">'
        '<link rel="icon" type="image/png" sizes="16x16" href="assets/alfa-omega-gelo-16.png">'
        '<link rel="icon" type="image/png" sizes="32x32" href="assets/alfa-omega-gelo-32.png">'
        '<link rel="apple-touch-icon" sizes="180x180" href="assets/alfa-omega-gelo-180.png">'
    )
    for name in ("plataforma.html", "legacy.html", *pages):
        target = output / name
        html = target.read_text(encoding="utf-8")
        html = re.sub(r'<link\b[^>]*\brel="(?:icon|shortcut icon|apple-touch-icon)"[^>]*>',
                      "", html, flags=re.IGNORECASE)
        if not re.search(r"</head>", html, flags=re.IGNORECASE):
            raise RuntimeError("Página pública sem cabeçalho: " + name)
        page_icons = icon_links if name == "index.html" else icon_links.replace(
            "alfa-omega-gelo", "pge-palavra-orbita")
        html = re.sub(r"</head>", page_icons + "</head>", html, count=1, flags=re.IGNORECASE)
        target.write_text(html, encoding="utf-8")
    shutil.copy2(ROOT / "deploy" / "alfa-omega-gelo.ico", output / "favicon.ico")
    institutional_assets = (
        "instituicao.css", "instituicao.js", "emblema-alfa-omega.webp",
        "ceu-fluido.webp",
    )
    entry = output / "index.html"
    entry_html = entry.read_text(encoding="utf-8")
    for name in institutional_assets:
        source = ROOT / "deploy" / name
        shutil.copy2(source, output / "assets" / name)
        # A new content hash gives the browser a new URL only when bytes change.
        version = hashlib.sha256(source.read_bytes()).hexdigest()[:12]
        asset_url = "assets/" + name
        entry_html = entry_html.replace('"' + asset_url + '"',
                                        '"' + asset_url + '?v=' + version + '"')
    entry.write_text(entry_html, encoding="utf-8")
    if (ROOT / "jogos").is_dir():
        shutil.copytree(ROOT / "jogos", output / "jogos", dirs_exist_ok=True)
    home_js = output / "assets" / "home.js"
    home_js.write_text(home_js.read_text(encoding="utf-8").replace(
        "https://plataforma-de-evangelizacao.github.io/site/#", "legacy.html#"), encoding="utf-8")
    # Old URLs are compatibility redirects, not a second application.
    shutil.rmtree(aurora)
    aurora.mkdir()
    def redirect(path, target):
        path.write_text(
            '<!doctype html><html lang="pt-BR"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            '<script defer src="' + ('../' if path.parent != output else '') + 'assets/canonical-redirect.js"></script>'
            '<title>Plataforma Global de Evangelização</title>'
            '<p><a id="canonical-destination" href="' + target + '">Acessar a plataforma</a></p></html>',
            encoding="utf-8")
    for name in pages:
        redirect(aurora / name, "../plataforma.html" if name == "index.html" else "../" + name)
    redirect(aurora / "administracao.html", "../admin/")
    redirect(output / "administracao.html", "admin/")
    # Compatibility for the old duplicate copied out of v49/assets.
    if (output / "assets" / "atlas-solidario.html").is_file():
        redirect(output / "assets" / "atlas-solidario.html", "../atlas-solidario.html")
    shutil.copy2(ROOT / "deploy" / "legacy-links.js", output / "assets" / "legacy-links.js")
    shutil.copy2(ROOT / "deploy" / "canonical-redirect.js", output / "assets" / "canonical-redirect.js")

for name in ("biblioteca.js", "catalog-index.js"):
    (output / "assets" / name).unlink(missing_ok=True)
catalog = output / "dados/biblioteca"
catalog.mkdir(parents=True, exist_ok=True)
for path in catalog.glob("*.json"):
    path.unlink()
(catalog / "catalogo.json").write_text(json.dumps({"versao": 3, "itens": [], "validUntil": None}))
(output / "dados/fontes-legitimas.json").unlink(missing_ok=True)

# Keep unrelated entries in the shared catalogue.
shared = output / "dados/catalogo-conteudos.json"
if shared.is_file():
    document = json.loads(shared.read_text())
    if isinstance(document, dict) and isinstance(document.get("itens"), list):
        document["itens"] = [
            item for item in document["itens"]
            if not isinstance(item, dict) or item.get("tipo") not in {"filme", "desenho", "serie"}
        ]
        shared.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n")

# Release allowlist: only public pages and their assets; the private Site is not a source tree for Pages.
portal = ROOT / "deploy" / "portal-2026"
manifest = ROOT / "deploy" / "portal-public-2026.json"
for name in json.loads(manifest.read_text(encoding="utf-8")):
    part = Path(name)
    if (part.is_absolute() or ".." in part.parts or
        not (len(part.parts) == 1 and part.suffix == ".html" or
             len(part.parts) >= 2 and part.parts[0] == "assets" and
             part.suffix in {".css", ".js", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".woff2", ".ico", ".txt"}) or
        re.search(r"admin|fixture|preview-demo|backup\.zip", name, re.I)):
        raise RuntimeError("Caminho proibido no manifesto do portal: " + name)
    source = portal / part
    target = output / part
    if source.is_symlink() or not source.is_file():
        raise RuntimeError("Fonte de publicação inválida: " + name)
    target.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, target)

# Keep the reported public addresses usable on the current /site/ host.
# Use only existing, published destinations; no link routes to private tools.
public_aliases = {
    "quem-somos.html": ("sobre-alfa-omega.html", "Quem somos"),
    "como-participar.html": ("participar.html#caminhos", "Como participar"),
    "transparencia.html": ("participar.html#transparencia", "Transparência"),
    "produtos-servicos.html": ("negocios.html#servicos", "Produtos e serviços"),
    "ferramentas.html": ("loja-digital.html#ferramentas", "Ferramentas e demonstrações"),
    "loja.html": ("loja-digital.html", "Loja Digital"),
    "downloads.html": ("central-downloads.html", "Central de Downloads"),
    "guias-equipamentos.html": ("suporte-informatica.html#equipamentos", "Guias de equipamentos"),
    "cursos-oficina.html": ("alpha-academy.html#informatica", "Cursos de informática"),
    "estudo-biblico.html": ("plataforma.html#estudo-diario", "Estudo bíblico diário"),
}
for name, (destination, label) in public_aliases.items():
    target = output / name
    page = destination.split("#", 1)[0]
    if target.exists() or page in public_aliases or not (output / page).is_file():
        raise RuntimeError("Destino público ausente, ambíguo ou duplicado: " + name)
    safe_url, safe_label = escape(destination), escape(label)
    refresh = '<meta http-equiv="refresh" content="0;url=' + safe_url + '">'
    extra_link = ""
    if name == "produtos-servicos.html":
        # A ação de orçamento antiga agora abre o briefing do catálogo.
        refresh = (
            "<script>location.replace(/^#(?:or(?:c|ç|%C3%A7)amento|solicitar)$/i.test(location.hash)"
            "?'negocios.html#solicitar':'negocios.html#servicos');</script>"
            "<noscript>" + refresh + "</noscript>"
        )
        extra_link = '<p><a href="negocios.html#solicitar">Preparar pedido de orçamento</a></p>'
    target.write_text(
        '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        '<title>' + safe_label + ' | Alfa e Ômega</title>'
        '<link rel="canonical" href="' + safe_url + '">' + refresh
        + '</head><body><main><h1>' + safe_label + '</h1><p><a href="' + safe_url
        + '">Abrir ' + safe_label + '</a></p>' + extra_link + '</main></body></html>\n',
        encoding="utf-8",
    )

# Fail closed if an internal corporate artifact would enter the public Pages build.
private_names = {"central-comercial.html", "central-local.html", "radar-autonomo.html",
                 "radar-autonomo.js", "estimador-ofertas.js", "radar-pncp.py", "radar-ted.py",
                 "radar_publico.py"}
for path in output.rglob("*"):
    if path.is_file() and (path.name in private_names or "icg-feed" in path.relative_to(output).parts):
        raise RuntimeError("Artefato interno proibido na publicação: " + str(path.relative_to(output)))

# Opt-in for the public PGE only. Do not style admin, aliases, SVG maps, or chart data.
pge_palette = ROOT / "deploy" / "pge-petroleo.css"
pge_style = output / "assets" / pge_palette.name
shutil.copy2(pge_palette, pge_style)
pge_style_version = hashlib.sha256(pge_palette.read_bytes()).hexdigest()[:12]
pge_public_pages = (
    "plataforma.html", "legacy.html", "biblioteca.html", "projetos.html",
    "atlas-solidario.html", "participar.html", "aluno.html", "aluno-acesso.html",
    "cuide-se.html", "guia-cuidado.html", "aluno/index.html",
    "assets/simulador/index.html",
    "jogos/amor-ao-proximo/index.html",
)
for name in pge_public_pages:
    target = output / name
    html = target.read_text(encoding="utf-8")
    href = "../" * (len(Path(name).parts) - 1) + "assets/" + pge_palette.name
    html, roots = re.subn(r"<html\b", '<html data-ao-pge="' + name + '"', html, count=1,
                          flags=re.IGNORECASE)
    # The archive has its own selector and preference, but a fresh visit starts dark.
    if name == "legacy.html":
        html = html.replace('<html data-ao-pge="legacy.html"', '<html data-ao-pge="legacy.html" data-theme="dark"', 1)
        html = html.replace(
            'if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.dataset.theme="dark";',
            'if(t==="light")document.documentElement.dataset.theme="light";', 1)
    # The PGE entry uses its original blue-globe theme from v49.
    # Keep the palette for every other route; do not alter their assets or markup.
    sheet = ("" if name == "plataforma.html" else
             '<link rel="stylesheet" href="' + href + '?v=' + pge_style_version + '">')
    html, heads = re.subn(r"</head>", sheet + "</head>", html, count=1, flags=re.IGNORECASE)
    if roots != 1 or heads != 1:
        raise RuntimeError("Estrutura da página pública PGE inválida: " + name)
    target.write_text(html, encoding="utf-8")


# Revalidate the browser cache only when a public portal theme asset changes.
portal_theme_names = ("ao-portal-corporativo.css", "ao-portal-corporativo.js")
portal_versions = {name: hashlib.sha256((output / "assets" / name).read_bytes()).hexdigest()[:12]
                   for name in portal_theme_names}
portal_pages = [name for name in json.loads(manifest.read_text(encoding="utf-8"))
                if name.endswith(".html")]
portal_pages += ["business-en.html", "business-es.html", "ofertas-corporativas.html", "portfolio/index.html"]
for name in portal_pages:
    target = output / name
    html = target.read_text(encoding="utf-8")
    if name == "index.html":
        html = html.replace('<meta name="theme-color" content="#18232d">',
                            '<meta name="theme-color" content="#102d3a">', 1)
    for asset, version in portal_versions.items():
        html = html.replace('assets/' + asset + '?v=1"', 'assets/' + asset + '?v=' + version + '"')
    target.write_text(html, encoding="utf-8")

# Company-only navigation polish. Source opt-in list comes from the public
# corporate manifest, not the filesystem; PGE routes/assets and aliases stay intact.
portal_header_asset = "ao-portal-headers.css"
portal_header_version = hashlib.sha256((output / "assets" / portal_header_asset).read_bytes()).hexdigest()[:12]
portal_samples = {"curso-informatica-do-zero.html", "curso-tecnologia-para-alunos.html",
                  "curso-tecnologia-para-comercio.html", "curso-tecnologia-para-professores.html"}
portal_market = {"apis-integracoes.html", "marketing-digital.html", "paineis-sob-medida.html",
                 "presenca-digital.html", "solucao-apps.html", "solucao-dados.html",
                 "solucao-sistemas.html", "solucao-sites.html"}
for name in portal_pages:
    if name == "index.html" or name in pge_public_pages or name.startswith(("v49/", "admin/", "aluno/", "jogos/", "assets/")):
        continue
    target = output / name
    html = target.read_text(encoding="utf-8")
    if 'data-convergencia-page="true"' in html:
        continue
    # A redirect is not a page with a navigable masthead.
    found = re.search(r"<header\b[^>]*>.*?</header>", html, re.IGNORECASE | re.DOTALL)
    if found is None:
        continue
    header = found.group(0)
    if name in portal_samples:
        # These four samples are part of Academy, not a support conversion funnel.
        header = (
          '<header class="portal-academy-sample"><div class="portal-academy-bar">'
          '<a class="portal-academy-brand" href="alpha-academy.html"><img src="assets/alfa-omega-transparente-64.png" width="32" height="32" alt="">Alfa Academy</a>'
          '<nav aria-label="Navegação da Alfa Academy"><a href="alpha-academy.html#informatica">Amostras de informática</a>'
          '<a href="aluno-academy.html">Área do aluno</a><a href="index.html">Alfa e Ômega</a></nav></div></header>'
        )
    if name in portal_market:
        header = header.replace('href="tecnologia.html#criar"', 'href="negocios.html"')
        header = header.replace('href="tecnologia.html#busca-direta"', 'href="tecnologia.html?buscar=1"')
    if name == "mapa-do-site.html":
        header = re.sub(r'(<a\b[^>]*\bclass="ao-shop-wordmark"[^>]*\bhref=")suporte-informatica.html', r'\1tecnologia.html', header, count=1)
        header = header.replace('href="tecnologia.html#criar"', 'href="negocios.html"')
    if name in {"business-en.html", "business-es.html", "portfolio/index.html"}:
        header = re.sub(r'(<a\b[^>]*\bclass="brand"[^>]*\bhref=")((?:\.\./)?)negocios.html',
                        r'\1\2tecnologia.html', header, count=1)
    if name == "alpha-academy.html":
        header = re.sub(r'(<a\b[^>]*\bclass="aa-brand"[^>]*\bhref=")#catalogo',
                        r'\1alpha-academy.html', header, count=1)
    if name.startswith("servico-"):
        header = header.replace('href="suporte-informatica.html#servicos">Serviços</a>',
                                'href="suporte-servicos.html">Serviços</a>')
    # A marca institucional leva à home, nunca à frente Tecnologia.
    if name != "index.html":
        first_link = re.search(r'<a\b([^>]*)>(.*?)</a>', header, re.I | re.S)
        if first_link and re.search(r"al(?:f|ph)a\s+e\s+ômega", re.sub(r"<[^>]+>", "", first_link[2]), re.I):
            depth = "../" * (len(Path(name).parts) - 1)
            attrs = re.sub(r'\bhref="[^"]*"', 'href="' + depth + 'index.html"', first_link[1], count=1)
            attrs = re.sub(r'\s+(?:aria-label|data-i18n-aria)="[^"]*"', '', attrs)
            mark = (
                '<a' + attrs + ' data-portal-wordmark aria-label="Alfa e Ômega, Tecnologia para servir">'
                '<img src="' + depth + 'assets/alfa-omega-transparente-64.png" alt="" width="34" height="34">'
                '<span>Alfa e Ômega<small>Tecnologia para servir</small></span></a>'
            )
            header = header[:first_link.start()] + mark + header[first_link.end():]
    header = re.sub(r"<header\b", "<header data-portal-masthead", header, count=1, flags=re.I)
    html = html[:found.start()] + header + html[found.end():]
    def drop_institution_return(match):
        item = match[0]
        label = " ".join(re.sub(r"<[^>]+>", "", item).split()).casefold()
        duplicate_home = (name == "mapa-do-site.html" and label == "portal") or (
                          name == "sobre-alfa-omega.html" and label == "voltar à home")
        return "" if duplicate_home or "institution-return" in item or label == "voltar ao site da alfa e ômega" else item
    html = re.sub(r"<a\b[^>]*>.*?</a>", drop_institution_return, html, flags=re.I | re.S)

    href = "../" * (len(Path(name).parts) - 1) + "assets/" + portal_header_asset
    html, heads = re.subn(r"</head>", '<link rel="stylesheet" href="' + href + '?v=' +
                          portal_header_version + '"></head>', html, count=1, flags=re.I)
    if heads != 1:
        raise RuntimeError("Cabeçalho corporativo sem head: " + name)
    target.write_text(html, encoding="utf-8")

# Bundle the support entry's same-directory cascade; do not touch other routes.
support_home = output / "suporte-informatica.html"
support_html = support_home.read_text(encoding="utf-8")
if 'data-convergencia-page="true"' not in support_html:
    support_head = re.search(r"<head\b[^>]*>.*?</head>", support_html, re.S | re.I)
    if support_head is None:
        raise RuntimeError("Suporte sem head")
    support_styles = list(re.finditer(
        r'<link rel="stylesheet" href="(?:\./)?(assets/[^"?]+\.css)(?:\?[^"]*)?">', support_head[0]
    ))
    if len(support_styles) < 2:
        raise RuntimeError("Folhas de estilo do Suporte ausentes")
    support_parts = []
    for match in support_styles:
        css_path = output / match[1]
        if css_path.parent != output / "assets":
            raise RuntimeError("Folha do Suporte fora do diretório esperado")
        content = css_path.read_text(encoding="utf-8")
        if re.search(r"@(charset|import)\b", content, re.I):
            raise RuntimeError("Folha do Suporte não concatenável: " + str(css_path.name))
        support_parts.append("/* " + css_path.name + " */\n" + content)
    support_bundle = ("\n\n".join(support_parts) + "\n").encode()
    support_token = hashlib.sha256(support_bundle).hexdigest()[:12]
    (output / "assets" / "ao-suporte-bundle.css").write_bytes(support_bundle)
    support_head_new = support_head[0]
    for i in range(len(support_styles)-1, -1, -1):
        match = support_styles[i]
        replacement = ('<link rel="stylesheet" href="assets/ao-suporte-bundle.css?v=' +
                       support_token + '">') if i == 0 else ""
        support_head_new = support_head_new[:match.start()] + replacement + support_head_new[match.end():]
    support_home.write_text(support_html[:support_head.start()] + support_head_new +
                            support_html[support_head.end():], encoding="utf-8")
else:
    # The adapted page already references the legacy bundle and the Convergência
    # CSS files independently. Rebuild the exact compatibility bundle.
    legacy_support_files = ['negocios.css', 'suporte-local.css', 'suporte-oficina.css', 'oficina-expansao.css', 'ao-navegacao.css', 'suporte-cinema.css', 'ao-mobile-polish.css', 'ao-shop-theme.css', 'ao-portal-corporativo.css', 'suporte-corporativo.css', 'ao-identidade.css', 'ao-tech-support.css', 'ao-tech-navigation.css', 'ao-portal-headers.css']
    legacy_support_parts = ['/* ' + n + ' */\n' + (output / 'assets' / n).read_text(encoding='utf-8') for n in legacy_support_files]
    (output / 'assets' / 'ao-suporte-bundle.css').write_bytes(('\n\n'.join(legacy_support_parts) + '\n').encode())
