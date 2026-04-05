const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://localhost:27017/test');
}
main()
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error(err));

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

const User = mongoose.model('User', userSchema);

// const Employee = mongoose.model('Employee', userSchema);

// const user1 = new User({name: "adam", email: "adam@gmail.com", age:30});
// user1.save();
// User.insertMany([
//   {name: 'Ram', email:"ram@gmail.com", age: 20},
//   {name: 'Sai', email:"sai@gmail.com", age: 18},
//   {name: 'Sri', email:"sri@gmail.com", age: 15},
// ]).then((data) => {console.log(data);});

// User.find().then((data) => {console.log(data);});
// User.find({age: {$gte:18}}).then((data) => {console.log(data);});
// User.findOne({_id: "69d0c77ee27096a6715aa638"}).then((data) => {console.log(data);});
// User.findById("69d0c77ee27096a6715aa638").then((data) => {console.log(data);});

// User.updateOne({name: "Ram"}, {age: 49}).then((data)=>{console.log(data);});
// User.updateMany({age:{$gt:15}}, {age:100}).then((data)=>{console.log(data);});
// User.findOneAndUpdate({name:"Ram"}, {age:60}, {new:true}).then((data)=>{console.log(data);});
// User.findByIdAndUpdate("69d121382d88d1e47bc0c439", {age:70}, {new:true}).then((data)=>{console.log(data);});

// User.deleteOne({name:"Sai"}).then((res) =>{ console.log(res); });
// User.deleteMany({age:{$lt:30}}).then((res)=>{console.log(res);});
// User.findByIdAndDelete("69d14d1ada66e8981d395896").then((res)=>{console.log(res);});
// User.findOneAndDelete({name:"Sai"}).then((res)=>{console.log(res);});

