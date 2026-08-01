import fs from 'node:fs'
import path from 'node:path'
import url from 'node:url'
import { transformHtmlTemplate } from '@unhead/vue/server'

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

//convert to absolute
const toAbsolute = (p) => path.resolve(__dirname, p);


//getting manifest
const manifest = JSON.parse(
    fs.readFileSync(toAbsolute('dist/static/.vite/ssr-manifest.json'), 'utf-8'),
);

//getting index.html
const template = fs.readFileSync(toAbsolute('dist/static/index.html'), 'utf-8');

const { render } = await import('./dist/server/entry-server.js');

//getting all path from pages directory in array
for (let url of getPages("src/pages", "")) {
    if (url.endsWith('index')) {
        url = url.substring(0,url.lastIndexOf('index'));
    }
    const [appHtml, preloadLinks, head] = await render(url, manifest)
    const html = await transformHtmlTemplate(head, template.replace(`<!--preload-links-->`, preloadLinks).replace(`<!--ssr-outlet-->`, appHtml))

    if (url.endsWith('/')) {
        url += "index";
    }
    const filePath = `dist/static${url}.html`
    console.log('pre-rendered:', filePath)
    checkDirExist(filePath)
    fs.writeFileSync(toAbsolute(filePath), html)

    if (fs.existsSync('dist/static/.vite')) {
        fs.rmSync(toAbsolute('dist/static/.vite'), {recursive: true})
    }

}

function checkDirExist(filePath) {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, {recursive: true});
    }
}


function getPages(startDir, extraDir) {
    let results = [];
    let fileList = fs.readdirSync(startDir + "/"+extraDir, {withFileTypes: true});
    for (const dirEnt of fileList) {
        const entry = (extraDir.length > 0 ? extraDir : "")+"/"+dirEnt.name;
        const cleanEntry = entry.replace(/\.vue$/, '').toLowerCase();
        console.log(cleanEntry)
        if (dirEnt.isDirectory()) {
            for (const children of getPages(startDir, entry)) {
                results.push(children);
            }
        } else {
            if (cleanEntry === '/index') {
                results.push("/")
            } else {
                results.push(cleanEntry);
            }
        }
    }
    return results;
}