function ConvertHandler() {
  const validUnits = ['gal', 'L', 'mi', 'km', 'lbs', 'kg'];
  const returnUnits = {
    gal: 'L',
    L: 'gal',
    mi: 'km',
    km: 'mi',
    lbs: 'kg',
    kg: 'lbs'
  };
  const spelledUnits = {
    gal: 'gallons',
    L: 'liters',
    mi: 'miles',
    km: 'kilometers',
    lbs: 'pounds',
    kg: 'kilograms'
  };

  const roundToFive = function(num) {
    return Number(num.toFixed(5));
  };
  
  this.getNum = function(input) {
    let numString = input.replace(/[a-zA-Z]+$/, '');

    if (numString === '') {
      return 1;
    }

    if ((numString.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    if (numString.includes('/')) {
      const nums = numString.split('/');
      const numerator = Number(nums[0]);
      const denominator = Number(nums[1]);

      if (nums[0] === '' || nums[1] === '' || isNaN(numerator) || isNaN(denominator)) {
        return 'invalid number';
      }

      return numerator / denominator;
    }

    let result = Number(numString);

    if (isNaN(result)) {
      return 'invalid number';
    }
    
    return result;
  };
  
  this.getUnit = function(input) {
    let unit = input.match(/[a-zA-Z]+$/);

    if (!unit) {
      return 'invalid unit';
    }

    let result = unit[0] === 'l' || unit[0] === 'L' ? 'L' : unit[0].toLowerCase();

    if (!validUnits.includes(result)) {
      return 'invalid unit';
    }
    
    return result;
  };
  
  this.getReturnUnit = function(initUnit) {
    return returnUnits[initUnit];
  };

  this.spellOutUnit = function(unit) {
    return spelledUnits[unit];
  };
  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
    }
    
    return roundToFive(result);
  };
  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
  
}

module.exports = ConvertHandler;
