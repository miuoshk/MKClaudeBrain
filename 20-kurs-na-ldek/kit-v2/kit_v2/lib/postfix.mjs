// Poprawki XML po pptxgenjs (za ref/fix.py): paleta i nazwa motywu, język pl-PL, wielkość grotów strzałek,
// akapity w notatkach, metadane. Na końcu kontrola: w pliku nie może być słowa „zenit”.
import fs from 'fs';
import JSZip from 'jszip';
import { K } from './theme.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function postfix(file, { themeName, title, author, company, subject }) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const names = Object.keys(zip.files).filter((n) => !zip.files[n].dir);
  const scheme = {
    dk1: K.butelka, lt1: K.kosc, dk2: K.las, lt2: K.krem, accent1: K.zielen, accent2: K.mech, accent3: K.patyna,
    accent4: K.porost, accent5: K.ciepleB, accent6: K.lekS, hlink: K.zielen, folHlink: K.las,
  };
  for (const n of names) {
    if (!/\.(xml|rels)$/.test(n)) continue;
    let x = await zip.file(n).async('string');
    const x0 = x;
    if (/ppt\/theme\/theme\d+\.xml$/.test(n)) {
      const clr = `<a:clrScheme name="${esc(themeName)}">` + Object.entries(scheme).map(([k, v]) => `<a:${k}><a:srgbClr val="${v}"/></a:${k}>`).join('') + '</a:clrScheme>';
      x = x.replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, clr);
      x = x.replace(/(<a:(?:theme|fontScheme|fmtScheme)\b[^>]*?\bname=")[^"]*"/g, `$1${esc(themeName)}"`);
    }
    if (/ppt\/(slides|slideLayouts|slideMasters|notesSlides|notesMasters)\//.test(n) || /presentation\.xml$/.test(n)) {
      x = x.replace(/lang="en-US"/g, 'lang="pl-PL"').replace(/altLang="en-US"/g, 'altLang="pl-PL"');
    }
    if (/ppt\/(slides|slideLayouts|slideMasters)\//.test(n)) {
      // kerning par włączony w PowerPoincie (LibreOffice ma go domyślnie) – tak samo liczy lib/measure.mjs
      x = x.replace(/<a:rPr\b([^>]*?)(\/?)>/g, (m, attrs, sl) => (attrs.includes('kern=') ? m : `<a:rPr${attrs} kern="1200"${sl}>`));
    }
    if (/ppt\/slides\/slide\d+\.xml$/.test(n)) {
      // groty strzałek: wyraźniejsze niż domyślne
      x = x.replace(/<a:tailEnd type="triangle"\/>/g, '<a:tailEnd type="triangle" w="lg" len="lg"/>');
      x = x.replace(/<a:ln w="(\d+)">((?:(?!<\/a:ln>).)*?<a:tailEnd)/g, '<a:ln w="$1" cap="flat">$2');
    }
    if (/ppt\/notesSlides\/notesSlide\d+\.xml$/.test(n)) {
      // pptxgenjs wpisuje notatkę jako jeden akapit ze znakami nowego wiersza → osobne akapity
      x = x.replace(/<a:p><a:r><a:rPr([^>]*)\/><a:t>([\s\S]*?)<\/a:t><\/a:r><a:endParaRPr[^>]*\/><\/a:p>/, (m, rpr, t) =>
        t.split(/\r?\n/).map((line) => (line.trim() ? `<a:p><a:r><a:rPr${rpr}/><a:t>${line}</a:t></a:r></a:p>` : `<a:p><a:endParaRPr${rpr}/></a:p>`)).join(''));
    }
    if (n === 'docProps/core.xml') {
      x = x.replace(/<dc:creator>[\s\S]*?<\/dc:creator>/, `<dc:creator>${esc(author)}</dc:creator>`)
        .replace(/<cp:lastModifiedBy>[\s\S]*?<\/cp:lastModifiedBy>/, `<cp:lastModifiedBy>${esc(author)}</cp:lastModifiedBy>`)
        .replace(/<dc:title>[\s\S]*?<\/dc:title>/, `<dc:title>${esc(title)}</dc:title>`)
        .replace(/<dc:subject>[\s\S]*?<\/dc:subject>/, `<dc:subject>${esc(subject)}</dc:subject>`);
    }
    if (n === 'docProps/app.xml') {
      x = x.replace(/<Company>[\s\S]*?<\/Company>/, `<Company>${esc(company)}</Company>`);
    }
    if (x !== x0) zip.file(n, x);
  }
  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 6 } });
  fs.writeFileSync(file, buf);
  // kontrola: zakazane słowo w całym pliku (XML i metadane)
  let hits = 0;
  for (const n of names) {
    if (!/\.(xml|rels)$/.test(n)) continue;
    const x = await zip.file(n).async('string');
    hits += (x.match(/zenit/gi) || []).length;
  }
  return { zenit: hits };
}
