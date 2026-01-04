const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, 'db_data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const CARS_FILE = path.join(DB_DIR, 'cars.json');

// Ensure db directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initialize files if they don't exist
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(CARS_FILE)) {
  fs.writeFileSync(CARS_FILE, JSON.stringify([], null, 2));
}

const db = {
  users: [],
  cars: [],

  loadUsers() {
    this.users = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
    return this.users;
  },

  saveUsers() {
    fs.writeFileSync(USERS_FILE, JSON.stringify(this.users, null, 2));
  },

  loadCars() {
    this.cars = JSON.parse(fs.readFileSync(CARS_FILE, 'utf8'));
    return this.cars;
  },

  saveCars() {
    fs.writeFileSync(CARS_FILE, JSON.stringify(this.cars, null, 2));
  },

  // User methods
  findUserByEmail(email) {
    this.loadUsers();
    return this.users.find(u => u.email === email);
  },

  findUserById(id) {
    this.loadUsers();
    return this.users.find(u => u._id === id);
  },

  createUser(userData) {
    this.loadUsers();
    const user = {
      _id: Date.now().toString(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    this.saveUsers();
    return user;
  },

  // Car methods
  findCarById(id) {
    this.loadCars();
    return this.cars.find(c => c._id === id);
  },

  getAllCars(filters = {}) {
    this.loadCars();
    let results = this.cars;

    if (filters.search) {
      const search = filters.search.toLowerCase();
      results = results.filter(c => 
        c.title.toLowerCase().includes(search) ||
        c.location.toLowerCase().includes(search)
      );
    }

    if (filters.minPrice) {
      results = results.filter(c => c.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      results = results.filter(c => c.price <= parseInt(filters.maxPrice));
    }

    return results;
  },

  createCar(carData) {
    this.loadCars();
    const car = {
      _id: Date.now().toString(),
      ...carData,
      images: carData.images || [],
      createdAt: new Date()
    };
    this.cars.push(car);
    this.saveCars();
    return car;
  },

  updateCar(id, updateData) {
    this.loadCars();
    const index = this.cars.findIndex(c => c._id === id);
    if (index !== -1) {
      this.cars[index] = { ...this.cars[index], ...updateData };
      this.saveCars();
      return this.cars[index];
    }
    return null;
  },

  deleteCar(id) {
    this.loadCars();
    this.cars = this.cars.filter(c => c._id !== id);
    this.saveCars();
    return true;
  }
};

module.exports = db;
