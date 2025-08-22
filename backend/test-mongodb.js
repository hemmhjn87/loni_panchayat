const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://hemendramahajan68:hemendra87@cluster0hem.j5ge6hs.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0Hem";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server (optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
    
    // Test creating a database and collection
    const db = client.db("loni-panchayat");
    const collection = db.collection("test");
    
    // Insert a test document
    const result = await collection.insertOne({ 
      test: "Hello MongoDB Atlas!", 
      timestamp: new Date() 
    });
    console.log("Test document inserted with ID:", result.insertedId);
    
    // Find the test document
    const findResult = await collection.findOne({ _id: result.insertedId });
    console.log("Found document:", findResult);
    
    // Clean up - delete the test document
    await collection.deleteOne({ _id: result.insertedId });
    console.log("Test document cleaned up successfully!");
    
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}

run().catch(console.dir);
