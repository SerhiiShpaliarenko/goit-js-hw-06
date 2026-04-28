class Storage {
  // Оголошуємо приватну властивість
  #items;

  // Конструктор приймає початковий масив товарів і записує його у приватну властивість
  constructor(initialItems) {
    this.#items = initialItems;
  }

  // Метод повертає масив поточних товарів
  getItems() {
    return this.#items;
  }

  // Метод додає новий товар до масиву
  addItem(newItem) {
    this.#items.push(newItem);
  }

  // Метод шукає товар за назвою і видаляє його
  removeItem(itemToRemove) {
    // Знаходимо індекс товару, який треба видалити
    const itemIndex = this.#items.indexOf(itemToRemove);
    
    // Якщо товар знайдено (індекс не -1), видаляємо його за допомогою splice
    if (itemIndex !== -1) {
      this.#items.splice(itemIndex, 1);
    }
  }
}

// Код для перевірки роботи класу (з умови)
const storage = new Storage(["Nanitoids", "Prolonger", "Antigravitator"]);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem("Droid");
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem("Prolonger");
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
