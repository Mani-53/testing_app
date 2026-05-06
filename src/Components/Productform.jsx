import React from "react";
import "./Productform.css";
import { useFormik } from "formik";
import { productApi, useAddproductMutation } from "../services/product";
function ProductForm() {
    const [add] = useAddproductMutation();
    const product = useFormik({
        initialValues: {
            productname: "",
            category: "",
            price: "",
            discount: "",
            stq: "",
            sku: "",
            image: ""
        },
        onSubmit: (values) => {
            console.log(values)
        }
    })
    return (
        <div className="maindiv">
            <form onSubmit={product.handleSubmit} encType="multipart/form-data" id="form">
                <div style={{ paddingLeft: "25px" }}>
                    <h3 style={{ fontWeight: "700", fontSize: "1.3em" }}>Add Product</h3>
                    <p>Fill in the details to list your product</p>
                </div>
                <div className="basic">
                    <div className="strong"><strong className="strongtag">Basic information</strong></div>
                    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                        <input type="text" placeholder="Product Name" name="productname" onChange={product.handleChange} />
                        <input type="text" placeholder="Category" name="category" onChange={product.handleChange} />
                    </div>
                    <textarea placeholder="Product Description"></textarea>
                </div>
                <div className="price">
                    <div className="strong"><strong className="strongtag">Pricing</strong></div>
                    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                        <input type="text" placeholder="Price" name="price" onChange={product.handleChange} />
                        <input type="text" placeholder="Discount %" name="discount" onChange={product.handleChange} />
                    </div>
                </div>
                <div className="inventory">
                    <div className="strong"><strong className="strongtag">Inventory</strong></div>
                    <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                        <input type="text" placeholder="Stock Quantity" name="stq" onChange={product.handleChange} />
                        <input type="text" placeholder="SKU" name="sku" onChange={product.handleChange} />
                    </div>
                </div>
                <div className="image">
                    <div className="strong"><strong className="strongtag">Product Image</strong></div>
                    <input type="file" name="image" onChange={product.handleChange} />
                </div>
                <button className="btn">Add Product</button>
            </form>
        </div>
    )
}
export default ProductForm;