const mongoose = require('mongoose');

async function main() {
  await mongoose.connect('mongodb://localhost:27017/amazon');
}
main()
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error(err));

// const bookSchema = new mongoose.Schema({
//     title:{
//         type: String,
//         required: true,
//     },
//     author:{
//         type: String,
//     },
//     price:{
//         type: Number,
//     },
// });

const bookSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        maxlength: 20,
    },
    author:{
        type: String,
    },
    price:{
        type: Number,
        min: [1, "Please Enter a valid price"],
    },
    discount: {
        type: Number,
        default: 0,
    },
    genre: [String],
    category: {
        type: String,
        enum: ["fiction", "Non-fiction"],
    },
});


const Book = mongoose.model("Book", bookSchema);

Book.findByIdAndUpdate("69d28c0022790242976acb83", {price: -100}, {runValidators: true}).
then((data)=>{console.log(data);}).
catch((err)=>{console.log(err.errors.price.properties.message);});

let book1 = new Book({
    title: "Maths",
    author: "Sharma",
    price: 500,
});
let book2 = new Book({
    
    author: "Sharma",
    price: 500,
});

// book2
// .save()
// .then((data) => {console.log(data);})
// .catch((err) => {console.log(err);});

// book1
// .save()
// .then((data) => {console.log(data);})
// .catch((err) => {console.log(err);});

