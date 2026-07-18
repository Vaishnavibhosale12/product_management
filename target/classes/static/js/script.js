
const API_URL = "/api/products";

let editProductId = null;


// =====================================
// PAGE LOAD
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    loadProducts
);


// =====================================
// LOAD ALL PRODUCTS
// =====================================

function loadProducts() {

    fetch(API_URL)

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Failed to load products"
                );

            }

            return response.json();

        })

        .then(products => {

            displayProducts(products);

        })

        .catch(error => {

            console.error(
                "LOAD ERROR:",
                error
            );

            alert(
                "Products load failed"
            );

        });

}


// =====================================
// DISPLAY PRODUCTS
// =====================================

function displayProducts(products) {

    const tableBody =
        document.getElementById(
            "productTableBody"
        );


    tableBody.innerHTML = "";


    if (
        !products ||
        products.length === 0
    ) {

        tableBody.innerHTML = `

            <tr>

                <td colspan="6">

                    No products found

                </td>

            </tr>

        `;

        return;

    }


    products.forEach(product => {


        const row =
            document.createElement(
                "tr"
            );


        row.innerHTML = `

            <td>
                ${product.productId}
            </td>


            <td>
                ${product.productName}
            </td>


            <td>
                ${product.category}
            </td>


            <td>
                ${product.price}
            </td>


            <td>
                ${product.quantity}
            </td>


            <td>

                <button
                    class="edit-btn"
                    onclick="
                        editProduct(
                            ${product.productId}
                        )
                    "
                >

                    Edit

                </button>


                <button
                    class="delete-btn"
                    onclick="
                        deleteProduct(
                            ${product.productId}
                        )
                    "
                >

                    Delete

                </button>

            </td>

        `;


        tableBody.appendChild(row);

    });

}


// =====================================
// ADD / UPDATE PRODUCT
// =====================================

function saveProduct() {


    const productName =
        document.getElementById(
            "productName"
        )
        .value
        .trim();


    const category =
        document.getElementById(
            "category"
        )
        .value
        .trim();


    const price =
        document.getElementById(
            "price"
        )
        .value;


    const quantity =
        document.getElementById(
            "quantity"
        )
        .value;


    if (

        productName === "" ||

        category === "" ||

        price === "" ||

        quantity === ""

    ) {

        alert(
            "Please fill all fields"
        );

        return;

    }


    const productData = {

        productName:
            productName,

        category:
            category,

        price:
            parseFloat(
                price
            ),

        quantity:
            parseInt(
                quantity
            )

    };


    let url =
        API_URL;


    let method =
        "POST";


    // UPDATE MODE

    if (
        editProductId !== null
    ) {

        url =
            `${API_URL}/${editProductId}`;

        method =
            "PUT";

    }


    fetch(

        url,

        {

            method:
                method,

            headers: {

                "Content-Type":
                    "application/json"

            },

            body:

                JSON.stringify(
                    productData
                )

        }

    )

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Save / Update failed"
                );

            }

            return response.json();

        })

        .then(data => {


            if (
                editProductId !== null
            ) {

                alert(
                    "Product updated successfully"
                );

            } else {

                alert(
                    "Product added successfully"
                );

            }


            clearForm();


            loadProducts();


        })

        .catch(error => {

            console.error(

                "SAVE / UPDATE ERROR:",

                error

            );


            alert(

                "Product save/update failed"

            );

        });

}


// =====================================
// EDIT PRODUCT
// =====================================

function editProduct(id) {


    fetch(

        `${API_URL}/${id}`

    )

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Product not found"
                );

            }

            return response.json();

        })

        .then(product => {


            editProductId =
                product.productId;


            document.getElementById(
                "productName"
            )
            .value =
                product.productName;


            document.getElementById(
                "category"
            )
            .value =
                product.category;


            document.getElementById(
                "price"
            )
            .value =
                product.price;


            document.getElementById(
                "quantity"
            )
            .value =
                product.quantity;


            document.getElementById(
                "saveBtn"
            )
            .innerText =
                "Update Product";


            window.scrollTo(

                {

                    top:
                        0,

                    behavior:
                        "smooth"

                }

            );

        })

        .catch(error => {

            console.error(

                "EDIT ERROR:",

                error

            );


            alert(

                "Edit product failed"

            );

        });

}


// =====================================
// DELETE PRODUCT
// =====================================

function deleteProduct(id) {


    if (

        !confirm(

            "Are you sure you want to delete this product?"

        )

    ) {

        return;

    }


    fetch(

        `${API_URL}/${id}`,

        {

            method:
                "DELETE"

        }

    )

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Delete failed"
                );

            }

            return response.text();

        })

        .then(message => {


            alert(

                "Product deleted successfully"

            );


            loadProducts();


        })

        .catch(error => {

            console.error(

                "DELETE ERROR:",

                error

            );


            alert(

                "Delete product failed"

            );

        });

}


// =====================================
// SEARCH PRODUCT
// =====================================

function searchProduct() {


    const productName =

        document.getElementById(

            "searchInput"

        )

        .value

        .trim();


    if (
        productName === ""
    ) {

        alert(

            "Please enter product name"

        );

        return;

    }


    fetch(

        `${API_URL}/search?productName=${encodeURIComponent(productName)}`

    )

        .then(response => {

            if (!response.ok) {

                throw new Error(
                    "Search failed"
                );

            }

            return response.json();

        })

        .then(products => {

            displayProducts(
                products
            );

        })

        .catch(error => {

            console.error(

                "SEARCH ERROR:",

                error

            );


            alert(

                "Product search failed"

            );

        });

}


// =====================================
// CLEAR FORM
// =====================================

function clearForm() {


    document.getElementById(

        "productName"

    )

    .value =
        "";


    document.getElementById(

        "category"

    )

    .value =
        "";


    document.getElementById(

        "price"

    )

    .value =
        "";


    document.getElementById(

        "quantity"

    )

    .value =
        "";


    editProductId =
        null;


    document.getElementById(

        "saveBtn"

    )

    .innerText =
        "Add Product";

}

