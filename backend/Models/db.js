const mongoose = require('mongoose');

const connectDB = async () => {
    let dbUrl = process.env.DB_URL;

    if (dbUrl && !dbUrl.includes('127.0.0.1') && !dbUrl.includes('localhost')) {
        try {
            await mongoose.connect(dbUrl);
            console.log('MongoDB Connected successfully to remote URI:', dbUrl);
            return;
        } catch (err) {
            console.warn('Remote DB Connection failed:', err.message);
        }
    }

    try {
        await mongoose.connect(dbUrl || 'mongodb://127.0.0.1:27017/task-manager', { serverSelectionTimeoutMS: 2000 });
        console.log('MongoDB Connected successfully to local instance');
    } catch (err) {
        console.warn('Local MongoDB not detected. Initializing lightweight In-Memory MongoDB Server (v6.0)...');
        try {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create({
                binary: { version: '6.0.14' }
            });
            const mongoUri = mongoServer.getUri();
            await mongoose.connect(mongoUri);
            console.log('In-Memory MongoDB Server Connected successfully at:', mongoUri);
        } catch (memErr) {
            console.error('Failed to initialize In-Memory MongoDB:', memErr.message);
        }
    }
};

connectDB();