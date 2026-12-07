
const form = document.getElementById("predictionForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const data = {
        Year_Birth: Number(document.getElementById("Year_Birth").value),
        Education: document.getElementById("Education").value,
        Marital_Status: document.getElementById("Marital_Status").value,
        Income: Number(document.getElementById("Income").value),
        Kidhome: Number(document.getElementById("Kidhome").value),
        Teenhome: Number(document.getElementById("Teenhome").value),
        Dt_Customer: document.getElementById("Dt_Customer").value,
        Recency: Number(document.getElementById("Recency").value),
        MntWines: Number(document.getElementById("MntWines").value),
        MntFruits: Number(document.getElementById("MntFruits").value),
        MntMeatProducts: Number(document.getElementById("MntMeatProducts").value),
        MntFishProducts: Number(document.getElementById("MntFishProducts").value),
        MntSweetProducts: Number(document.getElementById("MntSweetProducts").value),
        MntGoldProds: Number(document.getElementById("MntGoldProds").value),
        NumDealsPurchases: Number(document.getElementById("NumDealsPurchases").value),
        NumWebPurchases: Number(document.getElementById("NumWebPurchases").value),
        NumCatalogPurchases: Number(document.getElementById("NumCatalogPurchases").value),
        NumStorePurchases: Number(document.getElementById("NumStorePurchases").value),
        NumWebVisitsMonth: Number(document.getElementById("NumWebVisitsMonth").value),
        AcceptedCmp3: Number(document.getElementById("AcceptedCmp3").value),
        AcceptedCmp4: Number(document.getElementById("AcceptedCmp4").value),
        AcceptedCmp5: Number(document.getElementById("AcceptedCmp5").value),
        AcceptedCmp1: Number(document.getElementById("AcceptedCmp1").value),
        AcceptedCmp2: Number(document.getElementById("AcceptedCmp2").value),
        Complain: Number(document.getElementById("Complain").value)
    };

    resultDiv.style.display = "block";
    resultDiv.className = "result";
    resultDiv.textContent = "Prédiction en cours...";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const answer = await response.json();

        if (!response.ok) {
            throw new Error(answer.error || "Erreur lors de la prédiction");
        }

        resultDiv.className = "result success";

        resultDiv.innerHTML = `
            <h3>Résultat de la prédiction</h3>
            <p><strong>Réponse du client :</strong> ${answer.result}</p>
            <p><strong>Prediction :</strong> ${answer.prediction}</p>
            <p><strong>Probabilité d'acceptation :</strong> 
            ${(answer.probability * 100).toFixed(2)}%</p>
        `;

    } catch (error) {
        resultDiv.className = "result error";
        resultDiv.textContent = "Erreur : " + error.message;
    }
});
