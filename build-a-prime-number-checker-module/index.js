function isPrime(number) {
  // 1. Un nombre premier doit être > 1
  if (number <= 1) {
    return false;
  }

  // 2. On teste les diviseurs de 2 jusqu'à la racine carrée du nombre
  for (let i = 2; i <= Math.sqrt(number); i++) {
    // 3. Si i divise number, il n'est pas premier
    if (number % i === 0) {
      return false;
    }
  }

  // 4. Aucun diviseur trouvé : il est premier
  return true;
}

module.exports = { isPrime };