import mongoose from 'mongoose';

const loginSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'userType', // Dynamic reference to the specific user type (Customer, Admin, Vendor, etc.)
  },
  userType: {
    type: String,
    required: true,
    enum: ['Customer', 'Admin'], // Add more user types as needed
  },
  status: {
    type: String,
    enum: ['Logged In', 'Logged Out'],
    required: true,
    default: 'Logged Out' // Default status is 'Logged Out'
  },
  loginTime: {
    type: Date,
    required: [true, 'Login time is required'],
    default: Date.now // Default to current date when logged in
  },
  logoutTime: {
    type: Date,
    default: null // Null initially, will be populated when the user logs out
  },
  ipAddress: {
    type: String,
    required: false, // Optional field for storing IP address
    validate: {
      validator: function (value) {
        return /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(value);
      },
      message: 'Invalid IP address format'
    }
  },
  device: {
    type: String,
    required: false, // Optional field for tracking device
    maxlength: [100, 'Device name cannot exceed 100 characters']
  }
}, { timestamps: true });

const LoginModel = mongoose.model('login', loginSchema);
export default LoginModel;
