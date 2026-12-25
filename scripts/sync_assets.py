"""Regenera las capturas reales de GreenHarmony y la imagen OG.

Uso:
    python scripts/sync_assets.py

Requiere el repositorio `CompletedProjects` clonado junto a `portfolio`
(`../CompletedProjects`), Google Chrome y Pillow (opcional para optimizar PNG).
Las capturas se renderizan con el CSS, JS, imágenes y estructura reales de las
plantillas Thymeleaf del proyecto; los registros de la tabla son ilustrativos.
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def find_chrome(explicit: str | None) -> Path:
    if explicit:
        return Path(explicit)
    for candidate in (
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ):
        if Path(candidate).exists():
            return Path(candidate)
    raise SystemExit("No se encontró Chrome/Edge. Pasá --chrome con la ruta del navegador.")


def render(chrome: Path, html: Path, png: Path, width: int, height: int) -> None:
    subprocess.run(
        [
            str(chrome), "--headless=new", "--disable-gpu", "--hide-scrollbars",
            "--force-device-scale-factor=1", f"--window-size={width},{height}",
            f"--screenshot={png}", html.as_uri(),
        ],
        check=True,
        capture_output=True,
        timeout=90,
    )


def optimize(path: Path, width: int, height: int) -> None:
    try:
        from PIL import Image
    except ImportError:
        return
    image = Image.open(path).convert("RGB")
    if image.size != (width, height):
        image = image.resize((width, height), Image.Resampling.LANCZOS)
    if width <= 1280:
        image = image.quantize(colors=192, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        image.save(path, optimize=True)
    else:
        image.save(path, optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--source", default=str(ROOT.parent / "CompletedProjects"))
    parser.add_argument("--chrome", default=None)
    args = parser.parse_args()

    source = Path(args.source) / "cr.ac.una.vivero1" / "src" / "main" / "resources"
    if not source.exists():
        raise SystemExit(f"No se encontraron los recursos del proyecto en {source}")

    chrome = find_chrome(args.chrome)
    work = ROOT / ".asset-render"
    (work / "css").mkdir(parents=True, exist_ok=True)
    (work / "js").mkdir(parents=True, exist_ok=True)
    (work / "images").mkdir(parents=True, exist_ok=True)
    shutil.copy(source / "static/css/style.css", work / "css/style.css")
    shutil.copy(source / "static/js/funciones.js", work / "js/funciones.js")
    shutil.copy(source / "static/images/logo.png", work / "images/logo.png")

    head = """<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css"></head>"""

    sidebar = """<aside class="sidebar">
  <div class="sidebar-brand"><div class="brand-icon"><svg viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.17 3.82 19.97c.8 1.27 2.29 1.97 3.66 1.56C9.57 20.9 11 18 12 17c4 4 8 2 9-3 1-5-1-8-4-6z"/></svg></div>
  <div><div class="brand-name">GreenHarmony</div><div class="brand-sub">Administración · Vivero</div></div></div>
  <nav class="sidebar-nav">
    <span class="nav-label">Principal</span><a class="nav-link __INICIO__">🏠 Inicio</a>
    <span class="nav-label">Inventario</span><a class="nav-link">🌿 Plantas</a><a class="nav-link">🌱 Cultivos</a><a class="nav-link">🧪 Insumos</a>
    <span class="nav-label">Gestión</span><a class="nav-link">👥 Usuarios</a><a class="nav-link">🛒 Compras</a>
    <a class="nav-link __VISITAS__">📅 Visitas</a><a class="nav-link">🚚 Entregas</a><a class="nav-link">💰 Ventas</a><a class="nav-link">📋 Quejas</a>
    <span class="nav-label">Más</span><a class="nav-link">🏷️ Promociones</a><a class="nav-link">📦 Empaques</a><a class="nav-link">🗺️ Zonas</a><a class="nav-link">✅ Tareas</a>
  </nav>
  <div class="sidebar-foot"><div class="foot-avatar">AD</div><div><div class="foot-name">Admin</div><div class="foot-role">Administrador</div></div></div>
</aside>"""

    cards = [
        ("🌿", "Plantas", "Catálogo e inventario de plantas"),
        ("🌱", "Cultivos", "Seguimiento de cultivos"),
        ("🧪", "Insumos", "Inventario de insumos"),
        ("👥", "Usuarios", "Clientes y administradores"),
        ("🛒", "Compras", "Registro de compras"),
        ("💰", "Ventas", "Historial de ventas"),
        ("📅", "Visitas", "Agenda de visitas"),
        ("🚚", "Entregas", "Control de entregas"),
        ("📋", "Quejas y Sugerencias", "Gestión de quejas de clientes"),
        ("🏷️", "Promociones", "Descuentos activos"),
        ("📦", "Empaques", "Stock de empaques"),
        ("🗺️", "Zonas", "Zonas del vivero"),
        ("✅", "Tareas", "Seguimiento de tareas"),
    ]
    dash_cards = "\n".join(
        f'<a class="dash-card"><div class="dash-icon">{i}</div><div class="dash-info"><div class="dash-name">{n}</div><div class="dash-desc">{d}</div></div><div class="dash-arrow">›</div></a>'
        for i, n, d in cards
    )

    pages = {
        "greenharmony-dashboard": f"""<!doctype html><html lang="es">{head}<body data-base="/"><div class="app">
{sidebar.replace("__INICIO__", "active").replace("__VISITAS__", "")}
<div class="main"><header class="topbar"><span class="crumb-now">Panel Administrador</span><div class="topbar-right"><a class="btn btn-outline btn-sm">🚪 Cerrar sesión</a></div></header>
<div class="page"><div class="page-header"><div><div class="page-title">Bienvenido, Admin</div><div class="page-sub">Panel de gestión completa del vivero GreenHarmony</div></div></div>
<div class="dashboard-grid">{dash_cards}</div></div></div></div></body></html>""",
        "greenharmony-login": f"""<!doctype html><html lang="es">{head}<body><div class="login-wrapper"><div class="login-box">
<div class="login-logo"><img src="images/logo.png" alt="GreenHarmony" style="max-width:140px;margin-bottom:8px;display:block;margin-left:auto;margin-right:auto;"/>GreenHarmony</div>
<div class="login-title">Ingresá tus credenciales para continuar</div>
<form><div class="form-group"><label>Correo electrónico</label><input type="email" placeholder="correo@ejemplo.com"/></div>
<div class="form-group"><label>Contraseña</label><input type="password" placeholder="••••••••"/></div>
<button type="button" class="btn btn-primary btn-full">Ingresar</button></form>
<div class="login-divider" style="margin-top:16px;">¿No tenés cuenta? <span style="color:var(--verde);font-weight:600;margin-left:4px;">Crear cuenta nueva</span></div>
<div class="login-divider">GreenHarmony © 2025</div></div></div></body></html>""",
    }

    rows_data = [
        ("Cliente A", "Admin G.", "14/05/2026", "09:00 AM – 10:30 AM", "Recorrido de catálogo", 2, "Confirmada"),
        ("Cliente B", "Admin G.", "15/05/2026", "11:00 AM – 12:00 PM", "Consulta de cultivos", 3, "Pendiente"),
        ("Cliente C", "Admin G.", "16/05/2026", "02:00 PM – 03:00 PM", "Seguimiento de pedido", 1, "Confirmada"),
        ("Cliente D", "Admin G.", "18/05/2026", "10:00 AM – 11:00 AM", "Visita de mantenimiento", 4, "Cancelada"),
        ("Cliente E", "Admin G.", "19/05/2026", "03:00 PM – 04:00 PM", "Asesoría de insumos", 2, "Pendiente"),
    ]
    rows = "\n".join(
        f'<tr><td>{c}</td><td>{a}</td><td>{f}</td><td>{h}</td><td>{m}</td><td>{p}</td>'
        f'<td><span class="badge {"badge-green" if e == "Confirmada" else ("badge-gray" if e == "Cancelada" else "badge-pendiente")}">{e}</span></td>'
        '<td><div class="btn-group"><a class="btn btn-outline btn-sm">Editar</a><a class="btn btn-danger btn-sm">Eliminar</a></div></td></tr>'
        for c, a, f, h, m, p, e in rows_data
    )

    pages["greenharmony-visitas"] = f"""<!doctype html><html lang="es">{head}<body data-base="/"><div class="app">
{sidebar.replace("__INICIO__", "").replace("__VISITAS__", "active")}
<div class="main"><header class="topbar"><span class="crumb">GreenHarmony</span><span class="crumb-sep">›</span><span class="crumb-now">Visitas</span><div class="topbar-right"><a class="btn btn-primary btn-sm">+ Agendar Visita</a></div></header>
<div class="page"><div class="page-header"><div><div class="page-title">Agenda de Visitas</div><div class="page-sub">Administra las visitas agendadas al vivero</div></div></div>
<div class="card"><div class="card-head"><span class="card-title">Lista de visitas</span><div style="display:flex;gap:8px;align-items:center;"><input type="text" class="input" style="width:200px;" placeholder="Buscar por motivo..."/><select class="input" style="width:150px;"><option>Todos los estados</option><option>Pendiente</option><option>Confirmada</option><option>Cancelada</option></select></div></div>
<table><thead><tr><th>Cliente</th><th>Administrador</th><th style="min-width:110px;">Fecha</th><th style="min-width:160px;">Horario</th><th>Motivo</th><th>Personas</th><th>Estado</th><th>Acciones</th></tr></thead>
<tbody id="cuerpoTablaVisitas">{rows}</tbody></table>
<div class="pagination"><span id="contadorVisitas">Mostrando <strong>1–5</strong> de <strong>5</strong></span><div class="pag-nav" id="paginacionVisitas"><button class="pag-btn" disabled>‹</button><button class="pag-btn active">1</button><button class="pag-btn" disabled>›</button></div></div>
</div></div></div></div><script src="js/funciones.js"></script></body></html>"""

    images_dir = PUBLIC / "images"
    images_dir.mkdir(parents=True, exist_ok=True)
    for name, html in pages.items():
        html_path = work / f"{name}.html"
        html_path.write_text(html, encoding="utf-8")
        png = images_dir / f"{name}.png"
        render(chrome, html_path, png, 1440, 900)
        optimize(png, 1280, 800)
        print("generada:", png.relative_to(ROOT))

    og_html = work / "og.html"
    og_html.write_text("""<!doctype html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#060812;color:#e6eaf7;font-family:'Plus Jakarta Sans',sans-serif;overflow:hidden}
.bg{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(148,163,184,.06) 1px,transparent 1px),linear-gradient(to bottom,rgba(148,163,184,.06) 1px,transparent 1px);background-size:48px 48px}
.g1{position:absolute;top:-180px;left:120px;width:760px;height:520px;background:rgba(37,99,235,.28);filter:blur(120px);border-radius:50%}
.g2{position:absolute;bottom:-220px;right:-80px;width:620px;height:520px;background:rgba(139,92,246,.28);filter:blur(120px);border-radius:50%}
.wrap{position:relative;padding:72px 84px;height:100%;display:flex;flex-direction:column;justify-content:space-between}
.eyebrow{font-family:'JetBrains Mono',monospace;font-size:18px;letter-spacing:.22em;text-transform:uppercase;color:#38bdf8}
h1{font-size:76px;line-height:1.05;font-weight:800;letter-spacing:-.03em;margin-top:22px}
.accent{background:linear-gradient(90deg,#38bdf8,#a78bfa);-webkit-background-clip:text;color:transparent}
p{font-size:25px;color:#cbd5e1;max-width:820px;margin-top:24px;line-height:1.5}
.foot{display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(255,255,255,.12);padding-top:24px;font-family:'JetBrains Mono',monospace;font-size:17px;color:#94a3b8}
.badge{display:inline-flex;align-items:center;gap:10px;border:1px solid rgba(56,189,248,.45);background:rgba(14,165,233,.12);color:#38bdf8;border-radius:999px;padding:10px 20px}
.dot{width:9px;height:9px;border-radius:50%;background:#34d399}
</style></head><body><div class="bg"></div><div class="g1"></div><div class="g2"></div>
<div class="wrap"><div><div class="eyebrow">Systems Information Engineer · Software Developer</div>
<h1>Tyson García Corrales<br><span class="accent">Desarrollo de software</span></h1>
<p>Sistemas reales con Java, Spring Boot, MySQL e interfaces claras. Proyectos verificables en GitHub.</p></div>
<div class="foot"><span class="badge"><span class="dot"></span> PORTAFOLIO PROFESIONAL</span><span>taysong252.github.io/portfolio</span></div>
</div></body></html>""", encoding="utf-8")
    og = PUBLIC / "og-image.png"
    render(chrome, og_html, og, 1200, 630)
    optimize(og, 1200, 630)
    print("generada:", og.relative_to(ROOT))
    shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    main()
