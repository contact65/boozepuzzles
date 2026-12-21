import mongoose from "mongoose";

const connection = {};

const dbConnect = async () => {
  if (connection.usConnected) {
    return;
  }
  mongoose.set("strictQuery", false);

  const db = await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  connection.isConnected = db.connections[0].readyState;
};

export default dbConnect;
