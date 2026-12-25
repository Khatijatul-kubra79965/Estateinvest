
// ============================================================
// ESTATEINVEST - COMPLETE SCRIPT.JS
// Browser-side JavaScript
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("EstateInvest script loaded successfully");


    // ========================================================
    // COMMON BUTTONS
    // ========================================================

    const allButtons = document.querySelectorAll("button");

    allButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            if (button.hasAttribute("onclick")) {
                return;
            }

        });

    });


    // ========================================================
    // BUYER MANAGEMENT
    // ========================================================

    const buyerForm =
        document.getElementById("buyerForm");

    const buyerList =
        document.getElementById("buyerList");

    const buyerSearch =
        document.getElementById("buyerSearch");


    // --------------------------------------------------------
    // LOAD BUYERS
    // --------------------------------------------------------

    async function loadBuyers() {

        if (!buyerList) return;

        try {

            console.log("Loading buyers...");

            const response = await fetch("/api/buyers");

            const buyers = await response.json();

            console.log("Buyers received:", buyers);

            if (!response.ok) {
                console.error("Buyer loading failed:", buyers);
                return;
            }

            buyerList.innerHTML = "";

            if (!Array.isArray(buyers)) {
                console.error("Buyer response is not an array");
                return;
            }

            buyers.forEach(function (buyer) {

                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${escapeHTML(buyer.name)}</td>
                    <td>${escapeHTML(buyer.email)}</td>
                    <td>${escapeHTML(buyer.phone)}</td>
                    <td>${escapeHTML(buyer.property)}</td>
                `;

                buyerList.appendChild(row);

            });

        } catch (error) {

            console.error("BUYER LOAD ERROR:", error);

        }

    }


    // --------------------------------------------------------
    // ADD BUYER
    // --------------------------------------------------------

    if (buyerForm) {

        buyerForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name =
                document.getElementById("buyerName").value.trim();

            const email =
                document.getElementById("buyerEmail").value.trim();

            const phone =
                document.getElementById("buyerPhone").value.trim();

            const property =
                document.getElementById("buyerRequirement").value.trim();

            if (!name || !email || !phone || !property) {

                alert("Please fill all buyer details.");
                return;

            }

            try {

                const response = await fetch("/api/buyers", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        phone: phone,
                        property: property
                    })

                });

                const result = await response.json();

                console.log("Buyer server response:", result);

                if (!response.ok) {

                    alert(result.message || "Failed to add buyer.");
                    return;

                }

                alert("Buyer added successfully!");

                buyerForm.reset();

                await loadBuyers();

            } catch (error) {

                console.error("BUYER ADD ERROR:", error);

                alert(
                    "Server connection failed. " +
                    "Make sure Node.js is running on port 5000."
                );

            }

        });

    }


    // --------------------------------------------------------
    // BUYER SEARCH
    // --------------------------------------------------------

    if (buyerSearch && buyerList) {

        buyerSearch.addEventListener("input", function () {

            const searchText =
                buyerSearch.value.toLowerCase().trim();

            const rows = buyerList.querySelectorAll("tr");

            rows.forEach(function (row) {

                const rowText = row.innerText.toLowerCase();

                row.style.display =
                    rowText.includes(searchText) ? "" : "none";

            });

        });

    }


    // ========================================================
    // SELLER MANAGEMENT
    // ========================================================

    const sellerForm =
        document.getElementById("sellerForm");

    const sellerList =
        document.getElementById("sellerList");

    const sellerSearch =
        document.getElementById("sellerSearch");


   
// --------------------------------------------------------
// LOAD SELLERS WITH SELLER ID
// --------------------------------------------------------

async function loadSellers() {

    if (!sellerList) return;

    try {

        console.log("Loading sellers...");

        const response = await fetch("/api/sellers");

        const sellers = await response.json();

        console.log("Sellers received:", sellers);

        if (!response.ok) {
            console.error("Seller loading failed:", sellers);
            return;
        }

        if (!Array.isArray(sellers)) {
            console.error("Seller response is not an array");
            return;
        }

        sellerList.innerHTML = "";

        if (sellers.length === 0) {
            sellerList.innerHTML = `
                <tr>
                    <td colspan="6">No sellers registered.</td>
                </tr>
            `;
            return;
        }

        sellers.forEach(function (seller) {

            const row = document.createElement("tr");

            row.innerHTML = `

                <td><strong>${escapeHTML(seller.seller_id)}</strong></td>

                <td>${escapeHTML(seller.name)}</td>

                <td>${escapeHTML(seller.email)}</td>

                <td>${escapeHTML(seller.phone)}</td>

                <td>${escapeHTML(seller.property || "-")}</td>

                <td class="seller-actions">

                    <button
                        type="button"
                        class="seller-edit-btn"
                        data-id="${Number(seller.seller_id)}">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="seller-delete-btn"
                        data-id="${Number(seller.seller_id)}">
                        Delete
                    </button>

                </td>

            `;

            sellerList.appendChild(row);

        });

    } catch (error) {

        console.error("SELLER LOAD ERROR:", error);

        sellerList.innerHTML = `
            <tr>
                <td colspan="6">Unable to load sellers.</td>
            </tr>
        `;

    }

}
  // --------------------------------------------------------
    // ADD SELLER
    // --------------------------------------------------------

    if (sellerForm) {

        sellerForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name =
                document.getElementById("sellerName").value.trim();

            const email =
                document.getElementById("sellerEmail").value.trim();

            const phone =
                document.getElementById("sellerPhone").value.trim();

            const property =
                document.getElementById("property")?.value.trim() ||
                document.getElementById("sellerProperty")?.value.trim();

            if (!name || !email || !phone || !property) {

                alert("Please fill all seller details.");
                return;

            }

            try {

                const response = await fetch("/api/sellers", {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        phone: phone,
                        property: property
                    })

                });

                const result = await response.json();

                console.log("Seller server response:", result);

                if (!response.ok) {

                    alert(result.message || "Failed to add seller.");
                    return;

                }

                alert("Seller added successfully!");

                sellerForm.reset();

                await loadSellers();

            } catch (error) {

                console.error("SELLER ADD ERROR:", error);

                alert(
                    "Server connection failed. " +
                    "Make sure Node.js is running."
                );

            }

        });

    }


    // --------------------------------------------------------
    // SELLER SEARCH
    // --------------------------------------------------------

    if (sellerSearch && sellerList) {

        sellerSearch.addEventListener("input", function () {

            const searchText =
                sellerSearch.value.toLowerCase().trim();

            const rows = sellerList.querySelectorAll("tr");

            rows.forEach(function (row) {

                const rowText = row.innerText.toLowerCase();

                row.style.display =
                    rowText.includes(searchText) ? "" : "none";

            });

        });

    }


    // ========================================================
    // SELLER EDIT AND DELETE
    // ========================================================

    if (sellerList) {

        sellerList.addEventListener("click", async function (event) {

            const button = event.target.closest("button");

            if (!button || !sellerList.contains(button)) {
                return;
            }


            // ------------------------------------------------
            // EDIT SELLER
            // ------------------------------------------------

            if (button.classList.contains("seller-edit-btn")) {

                const sellerId = button.dataset.id;

                const row = button.closest("tr");

                const oldName = row.children[0].innerText.trim();
                const oldEmail = row.children[1].innerText.trim();
                const oldPhone = row.children[2].innerText.trim();
                const oldProperty = row.children[3].innerText.trim();

                const newName = prompt("Enter seller name:", oldName);

                if (newName === null) return;

                const newEmail = prompt("Enter seller email:", oldEmail);

                if (newEmail === null) return;

                const newPhone = prompt("Enter seller phone:", oldPhone);

                if (newPhone === null) return;

                const newProperty = prompt("Enter property:", oldProperty);

                if (newProperty === null) return;

                if (!newName.trim()) {

                    alert("Seller name is required.");
                    return;

                }

                try {

                    const response = await fetch(
                        `/api/sellers/${sellerId}`,
                        {

                            method: "PUT",

                            headers: {
                                "Content-Type": "application/json"
                            },

                            body: JSON.stringify({

                                name: newName.trim(),
                                email: newEmail.trim(),
                                phone: newPhone.trim(),
                                property: newProperty.trim()

                            })

                        }
                    );

                    const result = await response.json();

                    if (!response.ok) {

                        alert(result.message || "Failed to update seller.");
                        return;

                    }

                    alert("Seller updated successfully!");

                    await loadSellers();

                } catch (error) {

                    console.error("SELLER UPDATE ERROR:", error);

                    alert("Server connection failed.");

                }

            }


            // ------------------------------------------------
            // DELETE SELLER
            // ------------------------------------------------

            if (button.classList.contains("seller-delete-btn")) {

                const sellerId = button.dataset.id;

                const confirmDelete = confirm(
                    "Are you sure you want to delete this seller?"
                );

                if (!confirmDelete) return;

                try {

                    const response = await fetch(
                        `/api/sellers/${sellerId}`,
                        {
                            method: "DELETE"
                        }
                    );

                    const result = await response.json();

                    if (!response.ok) {

                        alert(result.message || "Failed to delete seller.");
                        return;

                    }

                    alert("Seller deleted successfully!");

                    await loadSellers();

                } catch (error) {

                    console.error("SELLER DELETE ERROR:", error);

                    alert("Server connection failed.");

                }

            }

        });

    }


    // ========================================================
    // ADMIN DASHBOARD NAVIGATION
    // ========================================================

    const adminButtons =
        document.querySelectorAll("[data-page]");

    adminButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const page = button.dataset.page;

            if (page) {

                window.location.href = page;

            }

        });

    });


    // ========================================================
    // INITIAL DATA LOAD
    // ========================================================

    loadBuyers();

    loadSellers();


    // ========================================================
    // SAFE HTML FUNCTION
    // ========================================================

    function escapeHTML(value) {

        if (value === null || value === undefined) {
            return "";
        }

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


});
