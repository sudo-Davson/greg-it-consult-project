from flask import Flask, render_template, request, redirect, url_for
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        message = request.form['message']
        print(name, email, message)
        return redirect(url_for('contact'))
    return render_template('contact.html')

@app.context_processor
def inject_year():
    return {"current_year": datetime.now().year}

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5001, debug=True)
