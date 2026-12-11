/* Expand the same two source substitutions the viewer performs before it
   inserts a frame. This permits comparison of the exact published editions. */
function frameSource(deck, frame) {
  const [key, , shardIds] = deck.bundle.sources[frame.id];
  const shards = new Map();
  const prefix = frame.restoredFrom === 'v4' ? 'v4-' : '';
  return deck.text(key).replaceAll('\x03', frame.id).replace(/\x01(\d+)\x02/g, (_,num) => {
    const ix = Number(num), shard = Math.floor(ix / 128);
    if (!shardIds.includes(shard)) throw Error('Unknown inline style shard for ' + frame.id);
    if (!shards.has(shard)) shards.set(shard, JSON.parse(deck.text(prefix + 'inline-styles-' + shard)));
    return ' style="' + shards.get(shard)[ix % 128] + '"';
  });
}

function frameDocument(deck, frame, {Document, parseHTML}) {
  const attrs = deck.bundle.refinedAttrs?.[frame.id] || frame.htmlAttrs;
  return new Document(['html', attrs, [['head', {}, []], ['body', frame.bodyAttrs || {}, parseHTML(frameSource(deck, frame))]]]);
}

module.exports = {frameSource, frameDocument};
