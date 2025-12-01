// In-memory storage for demo purposes
let items = [
  { id: 1, name: 'Item 1', description: 'First item' },
  { id: 2, name: 'Item 2', description: 'Second item' },
  { id: 3, name: 'Item 3', description: 'Third item' }
];

class ItemsService {
  getAllItems() {
    return items;
  }

  getItemById(id) {
    return items.find(item => item.id === parseInt(id));
  }

  createItem(itemData) {
    const newItem = {
      id: items.length + 1,
      ...itemData
    };
    items.push(newItem);
    return newItem;
  }

  updateItem(id, updateData) {
    const index = items.findIndex(item => item.id === parseInt(id));
    if (index === -1) return null;
    
    items[index] = { ...items[index], ...updateData };
    return items[index];
  }

  deleteItem(id) {
    const index = items.findIndex(item => item.id === parseInt(id));
    if (index === -1) return false;
    
    items.splice(index, 1);
    return true;
  }
}

export default new ItemsService();