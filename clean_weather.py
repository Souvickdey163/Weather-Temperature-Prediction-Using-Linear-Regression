import pandas as pd


INPUT_FILE = "weatherHistory.csv"
OUTPUT_FILE = "weatherHistory_cleaned.csv"


def main() -> None:
    data = pd.read_csv(INPUT_FILE)

    print("First 5 rows:")
    print(data.head())
    print("\nDataset info:")
    print(data.info())

    # Clean up column names in case the source file has extra spaces.
    data.columns = data.columns.str.strip()
    print("\nColumns after stripping spaces:")
    print(list(data.columns))

    # Remove missing values and duplicates.
    data = data.dropna()
    data = data.drop_duplicates()

    print("\nData types before numeric conversion:")
    print(data.dtypes)

    # Convert numeric columns used for analysis/modeling.
    numeric_columns = [
        "Temperature (C)",
        "Apparent Temperature (C)",
        "Humidity",
        "Wind Speed (km/h)",
        "Wind Bearing (degrees)",
        "Visibility (km)",
        "Loud Cover",
        "Pressure (millibars)",
    ]

    for column in numeric_columns:
        data[column] = pd.to_numeric(data[column], errors="coerce")

    # Drop rows that became invalid after type conversion.
    data = data.dropna()

    print("\nNull values after cleaning:")
    print(data.isnull().sum())

    print("\nFinal shape:")
    print(data.shape)

    print("\nSummary statistics:")
    print(data.describe())

    data.to_csv(OUTPUT_FILE, index=False)
    print(f"\nCleaned dataset saved to: {OUTPUT_FILE}")


if __name__ == "__main__":
    main()
