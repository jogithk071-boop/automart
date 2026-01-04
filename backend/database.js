const { Sequelize, DataTypes } = require('sequelize');

// Create Sequelize instance
const sequelize = new Sequelize('automart', 'root', '2006', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
  define: {
    timestamps: true,
    underscored: true
  }
});

// Define User model
const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  userType: {
    type: DataTypes.STRING(50),
    defaultValue: 'buyer'
  },
  verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'users',
  timestamps: true
});

// Define Car model
const Car = sequelize.define('Car', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  mileage: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  location: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  condition: {
    type: DataTypes.STRING(50),
    defaultValue: 'Excellent'
  },
  sellerId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  images: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      const value = this.getDataValue('images');
      return value ? JSON.parse(value) : [];
    },
    set(val) {
      this.setDataValue('images', JSON.stringify(val || []));
    }
  }
}, {
  tableName: 'cars',
  timestamps: true
});

// Define associations
// Car.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
// User.hasMany(Car, { foreignKey: 'sellerId', as: 'listings' });

// Sync database
sequelize.sync({ alter: true }).catch(err => {
  console.error('Database sync error:', err);
});

module.exports = { sequelize, User, Car };
