class StringBuilder {
  // Оголошуємо приватну властивість
  #value;

  // Конструктор приймає початковий рядок
  constructor(initialValue) {
    this.#value = initialValue;
  }

  // Повертає поточне значення
  getValue() {
    return this.#value;
  }

  // Додає рядок у кінець
  padEnd(str) {
    this.#value += str; // Це те саме, що this.#value = this.#value + str;
  }

  // Додає рядок на початок
  padStart(str) {
    this.#value = str + this.#value;
  }

  // Додає рядок і на початок, і в кінець
  padBoth(str) {
    this.#value = str + this.#value + str;
  }
}

// Код для перевірки роботи класу
const builder = new StringBuilder(".");
console.log(builder.getValue()); // "."

builder.padStart("^");
console.log(builder.getValue()); // "^."

builder.padEnd("^");
console.log(builder.getValue()); // "^.^"

builder.padBoth("=");
console.log(builder.getValue()); // "=^.^="
