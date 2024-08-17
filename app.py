from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

import pandas as pd
import category_encoders as ce

def calculate_total_area(df):
    df['lotUnit'] = df['lotUnit'].replace({'acres': 43560.0, 'sqft': 1.0})
    df['lotArea'] = pd.to_numeric(df['lotArea'], errors='coerce')
    df['lotUnit'] = pd.to_numeric(df['lotUnit'], errors='coerce')
    df['totalArea'] = df['lotArea'] * df['lotUnit']
    return df

def create_features(df):
    df['total_rooms'] = df['bedrooms'] + df['bathrooms']
    df['dateSold'] = pd.to_datetime(df['dateSold'])
    df['sale_month'] = df['dateSold'].dt.month
    df['sale_quarter'] = df['dateSold'].dt.quarter
    return df


def encode_features(df, categorical_columns, encoder=None, target_column=None):
    if encoder is None:
        encoder = ce.CatBoostEncoder(cols=categorical_columns)
        if target_column is not None:
            y = df[target_column]
            df_encoded = encoder.fit_transform(df[categorical_columns], y)
        else:
            raise ValueError("Target column is required to fit the encoder")
    else:
        df_encoded = encoder.transform(df[categorical_columns])
    
    df = df.drop(columns=categorical_columns).join(df_encoded)
    return df

def preprocess_data(df, is_train=True, encoder=None):
    df = calculate_total_area(df)
    df = create_features(df)
    
    categorical_columns = ['state', 'zipcode', 'city', 'homeType', 'homeStatus']

    if encoder is None:
        raise ValueError("Encoder is required for test data preprocessing")
    df = encode_features(df, categorical_columns, encoder=encoder)
    
    df = df.drop(['dateSold'], axis=1)
    
    
    return df, encoder


app = Flask(__name__)
CORS(app)

# Load the encoder
with open('src\\assets\\encoder.pkl', 'rb') as f:
    encoder = pickle.load(f)

# Load the model
with open('src\\assets\\house_price_model.pkl', 'rb') as f:
    model = pickle.load(f)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
        # Create a DataFrame from the input data
    input_data = {
        'zipcode': [int(data.get('zipcode', ''))],
        'city': [str(data.get('city', ''))],
        'state': [str(data.get('state', ''))],
        'dateSold': [str(data.get('dateSold', ''))],
        'bathrooms': [int(data.get('bathrooms', 0))],
        'bedrooms': [int(data.get('bedrooms', 0))],
        'livingArea': [float(data.get('livingArea', 0))],
        'homeType': [str(data.get('homeType', ''))],
        'homeStatus': [str(data.get('homeStatus', ''))],
        'lotArea': [float(data.get('lotArea', 0))],
        'lotUnit': [str(data.get('lotUnit', 'sqft'))]
    }
    df_test = pd.DataFrame(input_data)

    # Preprocess the input data
    df_test_processed, _ = preprocess_data(df_test, is_train=False, encoder=encoder)
    X_test = df_test_processed

    # Make prediction
    prediction = model.predict(X_test)[0]

    # Convert numpy float32 to native float
    prediction = float(prediction)

    return jsonify({'prediction': prediction})

if __name__ == '__main__':
    app.run(debug=True)
