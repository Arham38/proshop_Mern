import mongoose from 'mongoose'
import dns from 'dns'

if (!process.env.VERCEL) {
  dns.setServers(['8.8.8.8', '8.8.4.4'])
}

let cachedPromise = null

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGO_URI, {
        useUnifiedTopology: true,
        useNewUrlParser: true,
        useCreateIndex: true,
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        poolSize: 5,
      })
      .then((conn) => {
        console.log(`MongoDB Connected: ${conn.connection.host}`.cyan.underline)
        return conn
      })
      .catch((error) => {
        cachedPromise = null
        console.error(`Error: ${error.message}`.red.underline.bold)
        throw error
      })
  }

  return cachedPromise
}

export default connectDB
