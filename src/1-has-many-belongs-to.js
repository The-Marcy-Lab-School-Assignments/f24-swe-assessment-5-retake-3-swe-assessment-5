const { getId } = require("./utils");

class ToDoItem {
  constructor(description, priorityLevel, isDone = false) {
    this.id = getId();
    this.description = description;
    this.priorityLevel = priorityLevel;
    this.isDone = isDone;
    this.createdAt = new Date();
  }
  toggle() {
    this.isDone = !this.isDone;
    return this.isDone;
  }
}

class ToDoList {
  static all = [];

  constructor(name) {
    this.id = getId();
    this.name = name;
    this._items = [];
    this.createdAt = new Date();
    ToDoList.all.push(this);
  }
  createItem(description, priorityLevel) {
    const item = new ToDoItem(description, priorityLevel);
    this._items.push(item);
    return item;
  }
  getItems() {
    return [...this._items];
  }
  getCompletedCount() {
    return this._items.filter((item) => item.isDone).length;
  }
  static list() {
    return [...ToDoList.all];
  }
  static findBy(id) {
    return ToDoList.all.find((list) => list.id === id);
  }
  addItem(description, priorityLevel) {
    return this.createItem(description, priorityLevel);
  }
}

module.exports = {
  ToDoItem,
  ToDoList,
};
