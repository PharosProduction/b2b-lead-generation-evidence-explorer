export function compare(oldText, newText) {
  function parse(text) {
    const map = new Map();
    for (const line of text.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const i=line.indexOf('|'), id=line.slice(0,i).trim(), prompt=line.slice(i+1).trim();
      if (i<1 || !id || !prompt) throw Error("Give each line an ID and a prompt separated by |.");
      if (map.has(id)) throw Error("Duplicate ID: "+id);
      map.set(id,prompt);
    }
    if (!map.size) throw Error("Enter at least one prompt on each side.");
    return map;
  }
  const old=parse(oldText), next=parse(newText);
  return Array.from(new Set([...old.keys(), ...next.keys()]), id=>({
    id, before:old.get(id)??null, after:next.get(id)??null,
    state: !old.has(id) ? 'Added' : !next.has(id) ? 'Retired' :
       old.get(id)===next.get(id) ? 'Unchanged' : 'Revised'
  }));
}
