import mongoose from 'mongoose'

const MONGO_URL = "mongodb+srv://gurpreetsandhu:gurpreetsingh12@secondcluster.r69ctbm.mongodb.net/tomato"

const connection = async ()=>{
    try {
        await mongoose.connect(MONGO_URL).then(()=>{
            console.log('connection done')
        })
    } catch (error) {
        console.log('error connecting to DB: '+ error);
    }
}

export default connection;