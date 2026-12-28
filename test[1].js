const assert = require('assert');
// Read the checking logic straight out of index.html.
const code = require('fs').readFileSync(__dirname + '/index.html', 'utf8').split('<script id="logic">')[1].split('</script>')[0];
const {check, checkList} = new Function(code + '; return {check, checkList};')();
assert(check('L17110MH1973PLC019786').valid);
assert.strictEqual(check('aaa1234').id, 'AAA-1234');
assert(!check('U12345XX2020PTC000001').valid);
assert(!check('U12345MH2099PTC000001', 2026).valid);
assert.strictEqual(check('U72200TN2015PTC1O1234').suggestion, 'U72200TN2015PTC101234');
assert(!check('hello').valid);
assert(checkList('AAA-1234\n\nAAA-1234')[1].warnings[0].includes('line 1'));
console.log('All tests passed');
assert.deepStrictEqual(check('U72200TN2015PTC1O1234').bad, [16]);
assert(!check('U72200TN20I5PTC101234').valid);
console.log('Highlight tests passed');
