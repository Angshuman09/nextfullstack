import mongoose from 'mongoose';

type ConnectionObject = {
    isConnected?: number
}

const connection : ConnectionObject = {};

async function dbConnect() : Promise<void>{
    if(connection.isConnected){
        console.log("db is already connected");
        return;
    }

    try {

        const db = await mongoose.connect(process.env.MONGO_URL || '', {});

        connection.isConnected = db.connections[0].readyState;
        console.log("mongodb connnected successful");
        
    } catch (error) {
        console.log("mongodb connection error occure: ",error);
        process.exit(1);
    }
}

export default dbConnect;