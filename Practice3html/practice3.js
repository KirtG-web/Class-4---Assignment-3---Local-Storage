document.addEventListener("DOMContentLoaded", () => {
    const serviceName = document.getElementById("serviceName");
    const servicePrice = document.getElementById("servicePrice");
    const serviceDesc = document.getElementById("serviceDesc");
    const result = document.getElementById("result");

    const saveBtn = document.getElementById("saveBtn");
    const loadBtn = document.getElementById("loadBtn");
    const clearBtn = document.getElementById("clearBtn");

    // Save service to localStorage
    saveBtn.addEventListener("click", () => {
        const serviceData = {
            name: serviceName.value.trim(),
            price: servicePrice.value.trim(),
            description: serviceDesc.value.trim()
        };

        // Validation
        if (!serviceData.name || !serviceData.price || !serviceData.description) {
            alert("Please fill out all fields before saving!");
            return;
        }

        if (isNaN(serviceData.price) || Number(serviceData.price) <= 0) {
            alert("Price must be a positive number!");
            return;
        }

        // Save to localStorage
        localStorage.setItem("petService", JSON.stringify(serviceData));

        result.innerHTML = `<span class="text-success">Service saved successfully!</span>`;

        // Clear form
        document.getElementById("serviceForm").reset();
    });

    // Load service from localStorage
    loadBtn.addEventListener("click", () => {
        const stored = localStorage.getItem("petService");
        if (stored) {
            const data = JSON.parse(stored);
            result.innerHTML = `
                <strong>Service Name:</strong> ${data.name}<br>
                <strong>Price:</strong> $${data.price}<br>
                <strong>Description:</strong> ${data.description}
            `;
        } else {
            result.innerHTML = `<span class="text-danger">No service found.</span>`;
        }
    });

    // Clear service from localStorage
    clearBtn.addEventListener("click", () => {
        localStorage.removeItem("petService");
        result.innerHTML = `<span class="text-danger">Service cleared.</span>`;
        document.getElementById("serviceForm").reset();
    });
});
