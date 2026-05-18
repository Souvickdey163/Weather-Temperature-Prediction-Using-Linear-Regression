import pandas as pd
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

FILE = "weatherHistory_cleaned.csv"


def main():
    # ==============================
    # 1. LOAD DATA
    
    # ==============================
    data = pd.read_csv(FILE)
    data.columns = data.columns.str.strip()

    # ==============================
    # 2. CLEAN DATA
    # ==============================
    if "Loud Cover" in data.columns:
        data = data.drop(columns=["Loud Cover"])

    # Fix datetime
    date = pd.to_datetime(data["Formatted Date"], utc=True, errors="coerce")
    data = data[date.notna()]

    # Feature engineering
    data["Month"] = date.dt.month
    data["Hour"] = date.dt.hour

    # Handle missing values
    data = data.fillna(data.mean(numeric_only=True))

    # Remove abnormal pressure rows that can weaken a linear model
    data = data[
        (data["Pressure (millibars)"] > 950)
        & (data["Pressure (millibars)"] < 1050)
    ]

    # ==============================
    # 3. FEATURES & TARGET
    # ==============================
    features = [
        "Humidity",
        "Wind Speed (km/h)",
        "Pressure (millibars)",
        "Visibility (km)",
        "Month",
        "Hour",
    ]

    target = "Temperature (C)"

    print("\nFeature Correlation with Temperature")
    print("------------------------------------")
    print(data[features + [target]].corr()[target].sort_values(ascending=False))

    X = data[features]
    y = data[target]

    # ==============================
    # 4. TRAIN-TEST SPLIT
    # ==============================
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.1, random_state=42
    )

    # Scale features so Linear Regression trains on comparable ranges
    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)

    # ==============================
    # 5. MODEL (LINEAR REGRESSION)
    # ==============================
    model = LinearRegression()
    model.fit(X_train, y_train)

    # ==============================
    # 6. PREDICTION
    # ==============================
    predictions = model.predict(X_test)

    # ==============================
    # 7. PERFORMANCE
    # ==============================
    print("\nLinear Regression Performance")
    print("-----------------------------")
    print(f"R2 Score: {r2_score(y_test, predictions):.4f}")
    print(f"MAE: {mean_absolute_error(y_test, predictions):.4f}")

    # ==============================
    # 8. GRAPH
    # ==============================
    plt.figure(figsize=(8,6))

    # Scatter
    plt.scatter(y_test, predictions, alpha=0.3, label="Predictions")

    # Perfect line
    min_val = min(y_test.min(), predictions.min())
    max_val = max(y_test.max(), predictions.max())
    plt.plot([min_val, max_val], [min_val, max_val],
             color="red", label="Perfect Line (y=x)")

    plt.xlabel("Actual Temperature")
    plt.ylabel("Predicted Temperature")
    plt.title("Linear Regression: Actual vs Predicted")
    plt.legend()
    plt.grid()

    plt.show()

    # ==============================
    # 9. INPUT GUIDE
    # ==============================
    print("\nExample Input:")
    print("Humidity: 0.7 | Wind Speed: 14 | Pressure: 1015")
    print("Visibility: 10 | Month: 5 | Hour: 11")

    # ==============================
    # 10. USER INPUT
    # ==============================
    h = float(input("Humidity: "))
    ws = float(input("Wind Speed: "))
    p = float(input("Pressure: "))
    v = float(input("Visibility: "))
    m = int(input("Month: "))
    hr = int(input("Hour: "))

    user = pd.DataFrame([[h, ws, p, v, m, hr]], columns=features)
    user = scaler.transform(user)

    result = model.predict(user)

    print(f"\n🌡️ Predicted Temperature: {result[0]:.2f} °C")


if __name__ == "__main__":
    main()
