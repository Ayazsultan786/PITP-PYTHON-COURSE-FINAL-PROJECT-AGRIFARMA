"""
app/routes/auth.py
Authentication blueprint for register, login, logout, and user profile.
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_user, logout_user, login_required, current_user
from app import db
from app.models import User
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    if current_user.is_authenticated:
        return redirect(url_for('main.index'))
    if request.method == 'POST':
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']
        confirm = request.form['confirm_password']
        role = request.form.get('role', 'farmer')
        mobile = request.form.get('mobile')
        city = request.form.get('city')
        state = request.form.get('state')
        country = request.form.get('country')
        profession = request.form.get('profession')
        expertise = request.form.get('expertise')

        if password != confirm:
            flash('Passwords do not match.', 'danger')
            return render_template('auth/register.html')
        if len(password) < 6:
            flash('Password must be at least 6 characters.', 'danger')
            return render_template('auth/register.html')
        if User.query.filter_by(username=username).first():
            flash('Username already exists.', 'danger')
            return render_template('auth/register.html')
        if User.query.filter_by(email=email).first():
            flash('Email is already registered.', 'danger')
            return render_template('auth/register.html')

        # pyright: ignore
        user = User(
            username=username,
            email=email,
            role=role,
            mobile=mobile,
            city=city,
            state=state,
            country=country,
            profession=profession,
            expertise=expertise
        )  # type: ignore
        user.set_password(password)

        # Set approval status based on role
        if role == 'consultant':
            user.is_approved = False  # Consultants need approval
        else:
            user.is_approved = True   # Farmers and regular users are approved by default

        db.session.add(user)
        db.session.commit()
        flash('Registration successful! Please log in.', 'success')
        return redirect(url_for('auth.login'))
    return render_template('auth/register.html')

@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('main.index'))
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        user = User.query.filter_by(email=email).first()
        if user and user.check_password(password):
            login_user(user)
            return redirect(url_for('main.index'))
        else:
            flash('Invalid email or password.', 'danger')
    return render_template('auth/login.html')

@auth_bp.route('/logout')
@login_required
def logout():
    logout_user()
    flash('You have been logged out.', 'info')
    return redirect(url_for('main.index'))

@auth_bp.route('/profile')
@login_required
def profile():
    """Shows the current logged-in user's profile page."""
    return render_template('auth/profile.html', user=current_user)
