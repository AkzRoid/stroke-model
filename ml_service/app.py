from flask import Flask, request, jsonify
import pickle, numpy as np, os, traceback

app=Flask(__name__)
MODEL_PATH='model/stroke_rf_model.pkl'

if not os.path.exists(MODEL_PATH): raise FileNotFoundError('Model not found at '+MODEL_PATH)
model=pickle.load(open(MODEL_PATH,'rb'))
FEATURES=['age','hypertension','heart_disease','avg_glucose_level','bmi','smoking']
@app.route('/predict',methods=['POST'])
def predict():
    try:
        d=request.get_json()
        X=[[float(d.get(f,0)) for f in FEATURES]]
        p=model.predict(X)[0];prob=model.predict_proba(X)[0,1]
        return jsonify({'stroke_risk':'yes'if p==1 else'no','probability':float(prob)})
    except Exception as e:
        traceback.print_exc();return jsonify({'error':str(e)}),500
if __name__=='__main__':app.run(host='0.0.0.0',port=5001)
