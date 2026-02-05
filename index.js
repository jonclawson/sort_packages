
function sort(width, height, length, mass) {
  if (typeof width !== 'number' 
    || typeof height !== 'number' 
    || typeof length !== 'number' 
    || typeof mass !== 'number') {
    throw new Error('All inputs must be numbers');
  }
  const volume = width * height * length;
  const bulky = volume >= 1000 || width >= 150 || height >= 150 || length >= 150;
  const heavy = mass >= 20;
  if (!bulky && !heavy) {
    return 'STANDARD';
  }
  if (!!bulky && !!heavy) {
    return 'REJECTED';
  }
  return 'SPECIAL';
}

module.exports = sort;