const { MongoClient } = require('mongodb');

module.exports = async (req, res) => {
  // تم وضع الباسورد الحقيقية Mu3utSLFYfOuJI4o
  const uri = "mongodb+srv://tradework1300_db_user:Mu3utSLFYfOuJI4o@cluster0.tbpgavk.mongodb.net/?appName=Cluster0";
  
  const client = new MongoClient(uri);

  try {
    await client.connect();
    // التأكد من اسم قاعدة البيانات والمجموعة
    const collection = client.db("TelegramBot").collection("users_orders");
    
    // سحب البيانات
    const data = await collection.find({}).toArray();
    
    // إرسال الرد
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).send(JSON.stringify(data));
    
  } catch (e) {
    res.status(500).json({ error: "خطأ في الاتصال: " + e.message });
  } finally {
    await client.close();
  }
};