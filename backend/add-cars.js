const { sequelize, User, Car } = require('./database.js');
const bcrypt = require('bcryptjs');

async function addCars() {
  try {
    await sequelize.sync();
    
    // Create sellers
    const sellers = [
      { name: 'Ahmed Hassan', email: 'seller1@test.com', phone: '966-501234567' },
      { name: 'Fatima Mohammed', email: 'seller2@test.com', phone: '966-502234568' },
      { name: 'Hassan Ali', email: 'seller3@test.com', phone: '966-503234569' },
      { name: 'Layla Ibrahim', email: 'seller4@test.com', phone: '966-504234570' },
      { name: 'Omar Khan', email: 'seller5@test.com', phone: '966-505234571' },
      { name: 'Sara Yousuf', email: 'seller6@test.com', phone: '966-506234572' }
    ];
    
    const sellerUsers = [];
    for (const seller of sellers) {
      const [user] = await User.findOrCreate({
        where: { email: seller.email },
        defaults: {
          name: seller.name,
          email: seller.email,
          password: await bcrypt.hash('password123', 10),
          phone: seller.phone,
          userType: 'seller',
          verified: true
        }
      });
      sellerUsers.push(user);
    }
    
    const cars = [
      { title: '2020 Honda Civic EX', price: 18999, year: 2020, mileage: 32500, location: 'Riyadh', condition: 'Excellent', description: 'Well-maintained Honda Civic with full service history.' },
      { title: '2019 Toyota Camry LE', price: 16500, year: 2019, mileage: 45200, location: 'Jeddah', condition: 'Very Good', description: 'Reliable Toyota Camry with excellent fuel efficiency.' },
      { title: '2021 Ford F-150 XLT', price: 32999, year: 2021, mileage: 28000, location: 'Dammam', condition: 'Excellent', description: 'Powerful pickup truck, great for work or recreation.' },
      { title: '2018 BMW X5 xDrive35i', price: 28500, year: 2018, mileage: 52000, location: 'Riyadh', condition: 'Good', description: 'Luxury SUV with premium features and panoramic roof.' },
      { title: '2022 Tesla Model 3', price: 42000, year: 2022, mileage: 12000, location: 'Jeddah', condition: 'Like New', description: 'Electric vehicle with autopilot and fast charging.' },
      { title: '2020 Nissan Altima SV', price: 17500, year: 2020, mileage: 38000, location: 'Khobar', condition: 'Excellent', description: 'Sedan with comfortable interior and good fuel economy.' },
      { title: '2019 Chevrolet Silverado', price: 25999, year: 2019, mileage: 55000, location: 'Riyadh', condition: 'Good', description: 'Full-size pickup truck with towing package.' },
      { title: '2021 Hyundai Elantra', price: 15999, year: 2021, mileage: 22000, location: 'Jeddah', condition: 'Excellent', description: 'Compact sedan with modern features and warranty.' },
      { title: '2020 Mazda CX-5', price: 21999, year: 2020, mileage: 41000, location: 'Riyadh', condition: 'Very Good', description: 'Compact SUV with great handling and reliable engine.' },
      { title: '2018 Audi A4', price: 24500, year: 2018, mileage: 58000, location: 'Dammam', condition: 'Good', description: 'German luxury sedan with premium features.' },
      { title: '2021 Kia Sportage EX', price: 19999, year: 2021, mileage: 28000, location: 'Riyadh', condition: 'Excellent', description: 'Compact SUV with spacious interior and advanced safety.' },
      { title: '2019 Jeep Wrangler', price: 26999, year: 2019, mileage: 46000, location: 'Jeddah', condition: 'Very Good', description: 'Off-road capable vehicle with removable doors and roof.' },
      { title: '2020 Volvo XC60', price: 31999, year: 2020, mileage: 35000, location: 'Riyadh', condition: 'Excellent', description: 'Luxury SUV with Scandinavian design and safety.' },
      { title: '2022 Hyundai Tucson', price: 20999, year: 2022, mileage: 8000, location: 'Khobar', condition: 'Like New', description: 'Modern compact SUV with latest technology.' },
      { title: '2018 Mercedes-Benz C300', price: 35999, year: 2018, mileage: 62000, location: 'Jeddah', condition: 'Good', description: 'Luxury sedan with premium interior and performance.' },
      { title: '2021 Toyota RAV4', price: 22999, year: 2021, mileage: 25000, location: 'Riyadh', condition: 'Excellent', description: 'Popular SUV with reliability and all-wheel drive.' },
      { title: '2019 Honda CR-V', price: 19999, year: 2019, mileage: 48000, location: 'Dammam', condition: 'Very Good', description: 'Compact SUV known for dependability and comfort.' },
      { title: '2020 Subaru Outback', price: 23999, year: 2020, mileage: 39000, location: 'Riyadh', condition: 'Excellent', description: 'All-wheel drive wagon with excellent ground clearance.' },
      { title: '2021 Mitsubishi Outlander', price: 18999, year: 2021, mileage: 19000, location: 'Jeddah', condition: 'Excellent', description: '3-row SUV perfect for families with great value.' },
      { title: '2020 Lexus RX 350', price: 38999, year: 2020, mileage: 42000, location: 'Riyadh', condition: 'Excellent', description: 'Luxury SUV with smooth ride and premium features.' },
      { title: '2019 Ford Edge SEL', price: 21500, year: 2019, mileage: 52000, location: 'Khobar', condition: 'Very Good', description: 'Midsize SUV with spacious interior and good power.' },
      { title: '2022 Kia Seltos', price: 16999, year: 2022, mileage: 6000, location: 'Riyadh', condition: 'Like New', description: 'Subcompact crossover with excellent fuel economy.' },
      { title: '2018 BMW 3 Series', price: 29999, year: 2018, mileage: 65000, location: 'Jeddah', condition: 'Good', description: 'Sporty luxury sedan with dynamic performance.' },
      { title: '2021 Nissan Rogue', price: 20499, year: 2021, mileage: 23000, location: 'Dammam', condition: 'Excellent', description: 'Compact crossover with innovative safety features.' },
      { title: '2020 Chevrolet Blazer', price: 24999, year: 2020, mileage: 43000, location: 'Riyadh', condition: 'Very Good', description: 'Midsize SUV with powerful engine and bold styling.' },
      { title: '2019 Toyota Highlander', price: 27999, year: 2019, mileage: 51000, location: 'Jeddah', condition: 'Very Good', description: '3-row SUV perfect for large families.' },
      { title: '2021 Volkswagen Jetta', price: 17999, year: 2021, mileage: 18000, location: 'Riyadh', condition: 'Excellent', description: 'Sedan with German engineering and reliability.' },
      { title: '2020 Infiniti QX50', price: 32999, year: 2020, mileage: 37000, location: 'Khobar', condition: 'Excellent', description: 'Luxury compact SUV with premium comfort.' },
      { title: '2018 Acura MDX', price: 33999, year: 2018, mileage: 61000, location: 'Jeddah', condition: 'Good', description: 'Luxury 3-row SUV with advanced technology.' },
      { title: '2022 Hyundai Venue', price: 14999, year: 2022, mileage: 4000, location: 'Riyadh', condition: 'Like New', description: 'Subcompact SUV with affordable price and features.' },
      { title: '2020 Mazda3 Sedan', price: 17999, year: 2020, mileage: 44000, location: 'Dammam', condition: 'Very Good', description: 'Compact sedan with sporty handling and fun to drive.' }
    ];

    const carImages = [
      'https://images.unsplash.com/photo-1549399542-7e3f8b83ad38?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1606611012820-a6dc9827ea14?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1566023967268-de3d4ad43191?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1590362891990-f8ddb41d3a3c?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b83ad38?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1606611012820-a6dc9827ea14?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1566023967268-de3d4ad43191?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1590362891990-f8ddb41d3a3c?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b83ad38?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1606611012820-a6dc9827ea14?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1566023967268-de3d4ad43191?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1590362891990-f8ddb41d3a3c?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=800&h=600&q=80',
      'https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=800&h=600&q=80'
    ];
    
    for (let i = 0; i < cars.length; i++) {
      await Car.create({
        ...cars[i],
        sellerId: sellerUsers[i % sellerUsers.length].id,
        images: JSON.stringify([carImages[i % carImages.length]])
      });
    }
    
    console.log('✅ Successfully added 30 cars with seller information!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

addCars();
