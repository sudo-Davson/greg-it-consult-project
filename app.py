import os
from datetime import datetime
from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-change-me")


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'GET':
        return redirect(url_for('index', _anchor='contact'))

    name = request.form.get('name', '').strip()
    email = request.form.get('email', '').strip()
    message = request.form.get('message', '').strip()

    if not name or not email or not message:
        flash("Please fill in all fields.", "error")
        return redirect(url_for('index', _anchor='contact'))

    app.logger.info("Contact form submitted: name=%s email=%s", name, email)
    flash("Thanks! We'll get back to you soon.", "success")
    return redirect(url_for('index', _anchor='contact'))


@app.context_processor
def inject_year():
    return {"current_year": datetime.now().year}


if __name__ == '__main__':
    debug = os.getenv("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=5001, debug=debug)
