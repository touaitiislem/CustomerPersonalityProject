
from flask import Flask, request, jsonify, render_template
import pandas as pd
import joblib
from pathlib import Path

app = Flask(__name__)

# Charger le modèle entraîné
MODEL_PATH = Path(__file__).parent / "customer_personality_model.joblib"
model = joblib.load(MODEL_PATH)

# Les 25 variables utilisées pendant l'entraînement
FEATURES = [
    'Year_Birth',
    'Education',
    'Marital_Status',
    'Income',
    'Kidhome',
    'Teenhome',
    'Dt_Customer',
    'Recency',
    'MntWines',
    'MntFruits',
    'MntMeatProducts',
    'MntFishProducts',
    'MntSweetProducts',
    'MntGoldProds',
    'NumDealsPurchases',
    'NumWebPurchases',
    'NumCatalogPurchases',
    'NumStorePurchases',
    'NumWebVisitsMonth',
    'AcceptedCmp3',
    'AcceptedCmp4',
    'AcceptedCmp5',
    'AcceptedCmp1',
    'AcceptedCmp2',
    'Complain'
]


@app.route("/", methods=["GET"])
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "JSON invalide"}), 400

    missing = [col for col in FEATURES if col not in data]

    if missing:
        return jsonify({
            "error": "Variables manquantes",
            "missing_features": missing
        }), 400

    try:
        # Préparer les données
        input_data = {col: data[col] for col in FEATURES}
        df = pd.DataFrame([input_data])

        # Appliquer les mêmes corrections que pendant l'entraînement
        if pd.notna(df.loc[0, 'Year_Birth']) and df.loc[0, 'Year_Birth'] <= 1900:
            df.loc[0, 'Year_Birth'] = 1970

        if pd.notna(df.loc[0, 'Income']) and df.loc[0, 'Income'] == 666666:
            df.loc[0, 'Income'] = 51390.0

        df['Marital_Status'] = df['Marital_Status'].replace({
            'Alone': 'Other',
            'Absurd': 'Other',
            'YOLO': 'Other'
        })

        # Prédiction
        prediction = int(model.predict(df)[0])
        probability = float(model.predict_proba(df)[0][1])

        return jsonify({
            "prediction": prediction,
            "result": "Oui" if prediction == 1 else "Non",
            "probability": round(probability, 4)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
