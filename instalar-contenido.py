#!/usr/bin/env python3
"""
Instalador de contenido Rise para el demo del campus.
=====================================================

Toma los ZIP exportados de Rise, identifica cada uno por su título y lo coloca
en la carpeta que le corresponde dentro de /cursos.

USO
    python3 instalar-contenido.py                 # busca los ZIP junto a este script
    python3 instalar-contenido.py ~/Descargas     # busca los ZIP en esa carpeta
    python3 instalar-contenido.py archivo.zip     # instala un solo ZIP

QUÉ HACE
    1. Abre cada ZIP y lee el <title> de content/index.html.
    2. Decide a qué recurso corresponde (Presentación, Módulo 1..4, Cierre).
       Si el título no es claro, usa el nombre del archivo.
    3. Vacía la carpeta destino y copia ahí el contenido de "content".
    4. Avisa de lo que instaló y de lo que sigue faltando.

No requiere instalar nada: solo Python 3.
"""

import re
import shutil
import sys
import tempfile
import unicodedata
import zipfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
CURSOS = RAIZ / "cursos"

# Carpeta destino -> palabras que identifican al recurso
RECURSOS = {
    "presentacion": ["presentacion"],
    "modulo-1": ["modulo 1", "modulo1", "modulo-1"],
    "modulo-2": ["modulo 2", "modulo2", "modulo-2"],
    "modulo-3": ["modulo 3", "modulo3", "modulo-3"],
    "modulo-4": ["modulo 4", "modulo4", "modulo-4"],
    "cierre": ["cierre"],
}


def normalizar(texto):
    """minúsculas, sin acentos, para comparar sin sorpresas"""
    texto = unicodedata.normalize("NFD", texto or "")
    texto = "".join(c for c in texto if unicodedata.category(c) != "Mn")
    return texto.lower().strip()


def identificar(zf, nombre_archivo):
    """Devuelve la carpeta destino a partir del título del curso o del nombre del ZIP."""
    titulo = ""
    for miembro in zf.namelist():
        if miembro.endswith("content/index.html") or miembro == "content/index.html":
            html = zf.read(miembro).decode("utf-8", errors="ignore")
            m = re.search(r"<title>(.*?)</title>", html, re.S)
            if m:
                titulo = m.group(1)
            break

    for candidato in (titulo, nombre_archivo):
        texto = normalizar(candidato)
        for destino, claves in RECURSOS.items():
            if any(clave in texto for clave in claves):
                return destino, titulo.strip()
    return None, titulo.strip()


def raiz_del_contenido(carpeta):
    """Localiza la carpeta que contiene index.html dentro de lo extraído."""
    directo = carpeta / "content" / "index.html"
    if directo.exists():
        return directo.parent
    encontrados = sorted(carpeta.rglob("index.html"), key=lambda p: len(p.parts))
    return encontrados[0].parent if encontrados else None


def instalar(zip_path):
    try:
        zf = zipfile.ZipFile(zip_path)
    except zipfile.BadZipFile:
        print(f"  ✗ {zip_path.name}: no es un ZIP válido")
        return False

    with zf:
        destino, titulo = identificar(zf, zip_path.stem)
        if destino is None:
            print(f"  ? {zip_path.name}: no reconocí el recurso"
                  f"{f' (título: {titulo})' if titulo else ''}. Cópialo a mano.")
            return False

        with tempfile.TemporaryDirectory() as tmp:
            zf.extractall(tmp)
            origen = raiz_del_contenido(Path(tmp))
            if origen is None:
                print(f"  ✗ {zip_path.name}: no encontré index.html dentro del ZIP")
                return False

            carpeta = CURSOS / destino
            if carpeta.exists():
                shutil.rmtree(carpeta)
            shutil.copytree(origen, carpeta)

    peso = sum(f.stat().st_size for f in (CURSOS / destino).rglob("*") if f.is_file())
    print(f"  ✓ {zip_path.name}  →  cursos/{destino}/   ({peso / 1048576:.1f} MB)")
    return True


def main():
    if not CURSOS.exists():
        CURSOS.mkdir(parents=True)

    argumento = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else RAIZ

    if argumento.is_file():
        zips = [argumento]
    elif argumento.is_dir():
        zips = sorted(argumento.glob("*.zip"))
    else:
        print(f"No existe la ruta: {argumento}")
        return 1

    if not zips:
        print(f"No encontré archivos .zip en {argumento}")
        print("Indícame dónde están:  python3 instalar-contenido.py ~/Descargas")
        return 1

    print(f"\nRevisando {len(zips)} archivo(s) en {argumento}\n")
    for z in zips:
        instalar(z)

    print("\nEstado de los recursos:")
    faltan = []
    for destino in RECURSOS:
        listo = (CURSOS / destino / "index.html").exists()
        print(f"  {'✓' if listo else '·'} cursos/{destino}")
        if not listo:
            faltan.append(destino)

    if faltan:
        print(f"\nFaltan {len(faltan)}. El campus los mostrará como pendientes hasta que los agregues.")
    else:
        print("\nTodo listo. Abre index.html y entra a Cursos Activos → Ir al Curso.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
