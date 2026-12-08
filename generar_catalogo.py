# Requiere: pip install lxml
from pathlib import Path
from lxml import etree
import re

p = Path(__file__).resolve().parent
xml = etree.parse(str(p / 'datos.xml'), etree.XMLParser(load_dtd=True, dtd_validation=True))
transformar = etree.XSLT(etree.parse(str(p / 'catalogo.xsl')))
contenido = str(transformar(xml))
f = p / 'catalog.html'
s = f.read_text(encoding='utf-8')
s, n = re.subn(r'(<div id="catalog">).*?(</div>\s*<p[^>]*id="empty")', lambda m: m[1] + '\n' + contenido + m[2], s, flags=re.S)
if n != 1:
    raise ValueError('No se encontró el contenedor del catálogo')
f.write_text(s, encoding='utf-8')
print('Catálogo validado y actualizado.')
