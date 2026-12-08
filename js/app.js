// Catálogo: transformación XML/XSLT y filtros.
const catalog = document.querySelector('#catalog');
if (catalog) {
    const search = document.querySelector('#search');
    const category = document.querySelector('#category');
    const status = document.querySelector('#status');
    let mode = 'versión generada con XSLT';

    function filter() {
        let count = 0;
        for (const card of catalog.querySelectorAll('.product')) {
            const visible = card.dataset.name.toLowerCase().includes(search.value.trim().toLowerCase())
                && (!category.value || card.dataset.category === category.value);
            card.hidden = !visible;
            if (visible) count++;
        }
        status.textContent = `${count} productos · ${mode}`;
        document.querySelector('#empty').hidden = count !== 0;
    }
    search.addEventListener('input', filter);
    category.addEventListener('change', filter);

    async function load() {
        try {
            if (typeof XSLTProcessor === 'undefined') throw Error('XSLT no disponible');
            const responses = await Promise.all([fetch('datos.xml'), fetch('catalogo.xsl')]);
            if (responses.some(r => !r.ok)) throw Error('HTTP');
            const parser = new DOMParser();
            const [xml, xsl] = await Promise.all(responses.map(async r => parser.parseFromString(await r.text(), 'application/xml')));
            if (xml.querySelector('parsererror') || xsl.querySelector('parsererror')) throw Error('XML');
            const processor = new XSLTProcessor();
            processor.importStylesheet(xsl);
            const fragment = processor.transformToFragment(xml, document);
            if (!fragment || !fragment.querySelector('.product')) throw Error('Transformación');
            catalog.replaceChildren(fragment);
            mode = 'XML + XSLT en el navegador';
        } catch (e) {
            mode = 'respaldo generado con XSLT';
        }
        filter();
    }
    load();
}

// Formulario de contacto: demostración sin servidor.
const form = document.querySelector('#contact-form');
if (form) {
    const product = new URLSearchParams(location.search).get('producto');
    if (product && /^P[0-9]{2}$/.test(product)) {
        document.querySelector('#subject').value = 'Consulta sobre ' + product;
    }
    form.addEventListener('submit', e => {
        e.preventDefault();
        document.querySelector('#form-status').textContent = 'Consulta validada correctamente. Demostración: no se enviaron datos.';
    });
}
