const mongoose=require('mongoose')

const connectDB=async()=>{
    try {
        const mongoUrl = process.env.MONGO_URL
        if (!mongoUrl) {
            throw new Error('MONGO_URL is not set in Backend/.env')
        }

        await mongoose.connect(mongoUrl)
        console.log("DB connected successfully");
    } catch (error) {
        console.error('Database connection failed:', error)
    }
}
module.exports=connectDB;