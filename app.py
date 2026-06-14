from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()

    gender = data.get('gender')
    weight = float(data.get('weight', 0))
    height = float(data.get('height', 0))
    age = int(data.get('age', 0))
    activity = float(data.get('activity', 1.2))

    if gender == 'male':
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    else:
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161
    
    tdee = bmr * activity

    bmr = round(bmr)
    tdee = round(tdee)

    reduction = tdee - 500
    maintenance = tdee
    bulking = tdee + 300

    return jsonify({
        'bmr': bmr,
        'tdee': tdee,
        'reduction': reduction,
        'maintenance': maintenance,
        'bulking': bulking
    })

if __name__== '__main__':
    app.run(debug=True)