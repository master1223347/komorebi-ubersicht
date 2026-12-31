// Short-lived local file operations. Paths are passed as data over stdin.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const root = path.join(os.homedir(), 'Library', 'Application Support', 'Komorebi');
const study = path.join(root, 'study');
const hash = text => crypto.createHash('sha256').update(text).digest('hex');
function safe(base, relative = '') {
  const target = path.resolve(base, relative);
  if (target !== base && !target.startsWith(base + path.sep)) throw Error('Path outside collection');
  let current = base;
  for (const part of path.relative(base, target).split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    if (fs.existsSync(current) && fs.lstatSync(current).isSymbolicLink()) throw Error('Symbolic links are not supported');
  }
  return target;
}
function apple(script, args = []) {
  return execFileSync('/usr/bin/osascript', ['-e', script, '--', ...args], { encoding:'utf8', timeout:120000 }).trim();
}
function choose(kind) {
  return apple('POSIX path of (choose ' + (kind === 'folder' ? 'folder' : 'file') + ' with prompt "Choose a Komorebi item")');
}
function trash(target) {
  apple('on run argv\ntell application "Finder" to delete (POSIX file (item 1 of argv) as alias)\nend run', [target]);
}
function walk(base, folder = '') {
  const target = safe(base, folder);
  if (!fs.existsSync(target)) return [];
  return fs.readdirSync(target, { withFileTypes:true }).filter(entry => !entry.isSymbolicLink() && !entry.name.startsWith('.'))
    .map(entry => ({ name:entry.name, path:path.join(folder,entry.name), directory:entry.isDirectory() }));
}
async function operation(req) {
  fs.mkdirSync(study, { recursive:true, mode:0o700 });
  const target = safe(study, req.path || '');
  switch (req.op) {
    case 'gmail': return await require('./gmail.cjs').gmail(req,choose);
    case 'media': return await require('./media.cjs').media(req,choose);
    case 'music': return require('./services.cjs').music(req);
    case 'weather': return await require('./services.cjs').weather(req);
    case 'search': {
      const matches=[]; const query=String(req.query||'').toLowerCase();
      function visit(folder) {
        for(const entry of walk(study,folder)) {
          if(entry.name.toLowerCase().includes(query)) matches.push(entry);
          if(entry.directory) visit(entry.path);
          else if(/\.md$/i.test(entry.name) && query && !entry.name.toLowerCase().includes(query)) {
            if(fs.readFileSync(safe(study,entry.path),'utf8').toLowerCase().includes(query)) matches.push(entry);
          }
          if(matches.length>=500) return;
        }
      }
      visit(''); return {entries:matches};
    }
    case 'asset': {
      const types={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp'};
      const mime=types[path.extname(target).toLowerCase()];
      if(!mime || fs.statSync(target).size>12000000) throw Error('Unsupported or oversized image');
      return {url:'data:'+mime+';base64,'+fs.readFileSync(target).toString('base64')};
    }
    case 'list': return { entries:walk(study,req.path || '') };
    case 'read': { const text=fs.readFileSync(target,'utf8'); return { text, revision:hash(text) }; }
    case 'write': {
      const previous=fs.existsSync(target)?fs.readFileSync(target,'utf8'):null;
      if ((previous===null?null:hash(previous)) !== (req.revision ?? null)) throw Error('File changed on disk. Reload before saving.');
      const temporary=target+'.'+crypto.randomUUID()+'.tmp';
      fs.writeFileSync(temporary,req.text,{mode:0o600,flag:'wx'});
      fs.renameSync(temporary,target);
      return { revision:hash(req.text) };
    }
    case 'mkdir': fs.mkdirSync(target); return {};
    case 'move': {
      const destination=safe(study,req.destination);
      if (fs.existsSync(destination)) throw Error('Destination exists');
      fs.renameSync(target,destination); return {};
    }
    case 'copy': {
      const destination=safe(study,req.destination);
      if (fs.existsSync(destination)) throw Error('Destination exists');
      fs.cpSync(target,destination,{recursive:true,errorOnExist:true,force:false,dereference:false}); return {};
    }
    case 'trash': if (target===study) throw Error('Cannot trash collection root'); trash(target); return {};
    case 'open': execFileSync('/usr/bin/open',[target]); return {};
    case 'choose': return { path:choose(req.kind) };
    case 'external-mkdir': if(!path.isAbsolute(req.path)) throw Error('Absolute path required'); fs.mkdirSync(req.path); return {};
    case 'external': {
      // The widget supplies a path chosen by the user and asks for a specific action.
      if (!path.isAbsolute(req.path)) throw Error('Absolute path required');
      const external=path.resolve(req.path);
      if (req.action==='list') return { entries:fs.readdirSync(external,{withFileTypes:true}).map(e=>({name:e.name,path:path.join(external,e.name),directory:e.isDirectory()})) };
      if (req.action==='open') execFileSync('/usr/bin/open',[external]);
      else if (req.action==='trash') trash(external);
      else if (req.action==='rename' || req.action==='copy' || req.action==='move') {
        const dest=path.resolve(req.destination);
        if (fs.existsSync(dest)) throw Error('Destination exists');
        if (req.action==='copy') fs.cpSync(external,dest,{recursive:true,force:false,errorOnExist:true});
        else fs.renameSync(external,dest);
      } else throw Error('Unsupported action');
      return {};
    }
    case 'export': {
      const result=apple('POSIX path of (choose file name with prompt "Export bookmarks" default name "bookmarks.html")');
      fs.writeFileSync(result,req.text,{flag:'w'}); return {};
    }
    case 'import': return { text:fs.readFileSync(choose('file'),'utf8') };
    default: throw Error('Unknown operation');
  }
}
(async()=>{try {
  const request=JSON.parse(Buffer.from(fs.readFileSync(0,'utf8'),'base64').toString('utf8'));
  process.stdout.write(JSON.stringify({ok:true,...await operation(request)}));
} catch (error) { process.stdout.write(JSON.stringify({ok:false,error:error.message})); }})();
