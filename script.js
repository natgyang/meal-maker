const menu = {
  _meal: '',
  _price: 0,
  set meal(mealToCheck) {
    if (typeof mealToCheck === 'string') {
      this._meal = mealToCheck;
    }
  },
  set price(priceToCheck) {
    if (typeof priceToCheck === 'number') {
      this._price = priceToCheck;
    }
  },
  get todaysSpecial() {
    if (this._meal && this._price) {
      return `Today's Special is <span>${this._meal}</span> for <span>$${this._price}</span>!`;
    } else {
      return 'Meal or price was not set correctly!';
    }
  }
};

function setSpecial() {
  const mealInput = document.getElementById('meal-input').value;
  const priceInput = parseFloat(document.getElementById('price-input').value);
  const error = document.getElementById('error');
  const result = document.getElementById('result');

  if (!mealInput || isNaN(priceInput) || priceInput <= 0) {
    error.style.display = 'block';
    result.style.display = 'none';
    return;
  }

  error.style.display = 'none';
  menu.meal = mealInput;
  menu.price = priceInput;
  document.getElementById('result-special').innerHTML = menu.todaysSpecial;
  result.style.display = 'block';
}

document.getElementById('price-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') setSpecial();
});