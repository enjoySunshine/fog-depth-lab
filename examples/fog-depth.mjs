import { fogAmount } from '../src/utils/math.js';
import { Vector } from '../src/vector.js';

function num(n) {
  const r = Math.round(n * 1000000) / 1000000;
  return Object.is(r, -0) ? '0' : String(r);
}
function check(got, want) {
  if (typeof got !== 'number' || Math.abs(got - want) > 1e-6) throw new Error(String(got) + ' != ' + want);
}
check(fogAmount(5), 0.5);
check(fogAmount(5, 0), 0);
check(fogAmount(5, 5), 1);
check(fogAmount(0), 0);
check(fogAmount(20), 1);
check(fogAmount(5, 20), 0.25);
check(fogAmount(8, 4), 1);
check(fogAmount(-2), 0);

function row(name, spot, far) {
  const ox = spot.x;
  const oy = spot.y;
  const out = spot.fog(far);
  if (spot.x !== ox || spot.y !== oy) throw new Error('spot moved');
  process.stdout.write(name + '\t' + num(spot.x) + '\t' + num(spot.y) + '\t' + num(out) + '\n');
}
const first = new Vector(5, 0);
row('plain', first);
row('zero', new Vector(5, 0), 0);
row('full', new Vector(5, 0), 5);
row('near', new Vector(0, 0));
row('far', new Vector(20, 0));
row('half', new Vector(5, 0), 20);
row('hot', new Vector(8, 0), 4);
row('neg', new Vector(-2, 1));
row('again', new Vector(5, 0));
if (first.x !== 5 || first.y !== 0) throw new Error('first moved');
