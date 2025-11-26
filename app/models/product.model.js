const sql = require("./db.js");

const Product = function (product) {
    this.pro_name = product.pro_name;
    this.price = product.price;
    this.cat_id = product.cat_id;
};

Product.getAll = result => {
    sql.query("SELECT * FROM products", (err, res) => {
        if (err) {
            console.log ("Error: ", err);
            result(null, err);
            return;
        }

        console.log ("Product: ", res);
        result(null, res)
    });   
};
Product.create = (newProduct, result) => {
    console.log(newProduct)
    sql.query("INSERT INTO products SET ?", newProduct, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        result(null, { id: response.insertId, ...newProduct });
    });
};

Product.updateById = (id, updatedProduct, result) => {
    sql.query( "UPDATE products SET ? WHERE id = ?", [updatedProduct, id], (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        if (response.affectedRows == 0) {
            //product not found with the specified id 
            result({ kind: "not_found"}, null);
            return;
        }
        result(null, { id: id, ...updatedProduct});
    });
};
Product.remove = (id, result) => {
    sql.query( "DELETE FROM products WHERE id = ?", id, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        if (response.afectedRows == 0) {
            //product not found eith the specified id 
            result({ kind: "not_found "}, null);
            return;
        }
        result(null, response);
    });
};


module.exports = Product;