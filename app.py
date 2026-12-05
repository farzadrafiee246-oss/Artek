"""
this is for our website
"""

from flask import Flask, Response, render_template, redirect, url_for, request, session, flash, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import os
from functools import wraps
from werkzeug.security import generate_password_hash, check_password_hash


app = Flask(__name__)

# The public URL is configurable for staging or a future verified host change.
app.config["SITE_URL"] = os.environ.get(
    "SITE_URL", "https://artek-studio.ir"
).rstrip("/")


#session wont work without a secret key
app.secret_key = "admin1405"



app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///company.db"
app.config["SQLACHEMY_TRACK_MODIFICATIONS"] = False


db = SQLAlchemy(app)


def canonical_url(endpoint):
    """Build canonical URLs from the configured public origin, never request Host."""
    return app.config["SITE_URL"] + url_for(endpoint)


@app.route("/robots.txt")
def robots_txt():
    return send_from_directory(app.root_path, "robots.txt", mimetype="text/plain")


@app.route("/sitemap.xml")
def sitemap_xml():
    return send_from_directory(app.root_path, "sitemap.xml", mimetype="application/xml")


@app.route("/humans.txt")
def humans_txt():
    return send_from_directory(app.root_path, "humans.txt", mimetype="text/plain; charset=utf-8")


@app.route("/site.webmanifest")
def site_webmanifest():
    return send_from_directory(app.root_path, "site.webmanifest", mimetype="application/manifest+json")


@app.route("/favicon.ico")
def favicon():
    return send_from_directory(app.root_path, "favicon.ico", mimetype="image/vnd.microsoft.icon")


@app.route("/icon-192.png")
def icon_192():
    return send_from_directory(app.root_path, "icon-192.png", mimetype="image/png")


@app.route("/icon-512.png")
def icon_512():
    return send_from_directory(app.root_path, "icon-512.png", mimetype="image/png")


@app.errorhandler(404)
def page_not_found(_error):
    return send_from_directory(app.root_path, "404.html"), 404

class Message(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    name = db.Column(db.String)
    phone_number = db.Column(db.String)
    content = db.Column(db.Text)
    time = db.Column(db.String)
    
class Comment(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    name = db.Column(db.String)
    idea = db.Column(db.Text)

    
    
class User(db.Model):
    id = db.Column(db.Integer, primary_key = True)
    username = db.Column(db.String, unique=True)
    # i dont find hash and security nessesery yet be aware that if google considers it unsecure then we should fix it
    #update : i did the security
    password = db.Column(db.String(255))
    phone_number = db.Column(db.String)
    role = db.Column(db.String(20), default="user")


with app.app_context():
    db.create_all()
    
    admin = User.query.filter_by(username="admin").first()

    if not admin:
        admin = User(
            username="admin",
            password=generate_password_hash("123456"),
            role="admin"
        )
        db.session.add(admin)
        db.session.commit()
        


def login_required(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        if session.get("logged_in") :
            return f(*args, **kwargs)
        
        else:
            flash("برای دسترسی ابتدا وارد شوید", "error")
            return redirect(url_for("login"))
        
    return wrapper
    
def admin_only(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        if not session.get("logged_in"):
            flash("برای دسترسی ابتدا وارد شوید", "error")
            return redirect(url_for("login"))
        if session.get("role") != "admin" :
            flash("مجاز نیست", "error")
            return redirect(url_for("login"))
        return f(*args, **kwargs)
    return wrapper



@app.route("/home" , methods = ["GET", "POST"])
def home():
    if request.method == "POST":
        name = request.form.get("name")
        phone_number = request.form.get("phone_number")
        content = request.form.get("content")
        message = Message(name = name ,
        phone_number = phone_number,
        content = content,
        time=datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
        db.session.add(message)
        db.session.commit()
        flash("موفق", "success")
        return redirect(url_for("home"))        
        

        
    
    
    return render_template(
        "base.html",
        canonical_url=canonical_url("home"),
        indexable=True,
    )

@app.route("/")
def redirect_to_home():
    return redirect(url_for("home"))


@app.route("/about")
def about():
    return render_template(
        "about.html",
        canonical_url=canonical_url("about"),
        indexable=True,
    )


@app.route("/example1")
def show_example1():
    return render_template("example1.html", indexable=False)

@app.route("/example2")
def show_example2():
    return render_template("example2.html", indexable=False)

@app.route("/example3")
def show_example3():
    return render_template("example3.html", indexable=False)

@app.route("/example4")
def show_example4():
    return render_template("example4.html", indexable=False)
@app.route("/example5")
def show_example5():
    return render_template("example5.html", indexable=False)


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]
        phone_number = request.form.get("phone_number", "").strip()

        if User.query.filter_by(username=username).first():
            flash("کاربر وجود دارد", "error")
            return redirect(url_for("register"))

        user = User(
            username=username,
            password=generate_password_hash(password)
            , phone_number = phone_number
        )

        db.session.add(user)
        db.session.commit()

        session["logged_in"] = True
        session["user_id"] = user.id
        session["role"] = user.role

        flash("ثبت‌نام با موفقیت انجام شد", "success")
        return redirect(url_for("home"))

    return render_template("register.html", indexable=False)

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form["username"]
        password = request.form["password"]

        user = User.query.filter_by(username=username).first()

        if user and check_password_hash(user.password, password):
            session["logged_in"] = True
            session["user_id"] = user.id
            session["role"] = user.role

            return redirect(url_for("home"))

        flash("نام کاربری یا رمز اشتباه است", "error")

    return render_template("login.html", indexable=False)
    


@app.route("/admin")
@admin_only
def admin_dashboard():
    
    #باعث می‌شود جدیدترین درخواست اول نمایش داده شود.
    messages = Message.query.order_by(Message.id.desc()).all()

    return render_template(
        "admin_dashboard.html",
        indexable=False,
        messages=messages)


@app.route("/comments", methods = ["GET", "POST"])
def comments():
    if request.method == "POST":
        name = request.form.get("name")
        idea = request.form.get("idea")
        comment = Comment(
            name = name,
            idea = idea
    )
        db.session.add(comment)
        db.session.commit()
        flash("موفق", "success")
        return redirect(url_for("home"))   
    
    return render_template("comment.html")









if __name__ == "__main__":
    app.run(debug= True)
