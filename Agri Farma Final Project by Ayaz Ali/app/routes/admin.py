"""
app/routes/admin.py
Admin panel: dashboard and management for users, products, and orders
"""

from flask import Blueprint, render_template, redirect, url_for, request, flash
from flask_login import login_required, current_user
from app.models import User, Product, Order
from app import db

admin_bp = Blueprint('admin', __name__)

def admin_only(f):
    """Decorator to restrict access to admin users only."""
    from functools import wraps
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if not current_user.is_authenticated or current_user.role != 'admin':
            flash("Admins only!", "danger")
            return redirect(url_for('auth.login'))
        return f(*args, **kwargs)
    return decorated_function

@admin_bp.route('/')
@admin_only
def dashboard():
    user_count = User.query.count()
    product_count = Product.query.count()
    order_count = Order.query.count()
    return render_template('admin/dashboard.html',
                           user_count=user_count,
                           product_count=product_count,
                           order_count=order_count)

@admin_bp.route('/users')
@admin_only
def users():
    users = User.query.all()
    return render_template('admin/users.html', users=users)

@admin_bp.route('/users/<int:user_id>/edit', methods=['GET', 'POST'])
@admin_only
def edit_user(user_id):
    user = User.query.get_or_404(user_id)
    if request.method == 'POST':
        user.name = request.form.get('name')
        user.email = request.form.get('email')
        user.is_active = 'is_active' in request.form
        db.session.commit()
        flash('User updated successfully!', 'success')
        return redirect(url_for('admin.users'))
    return render_template('admin/edit_user.html', user=user)

@admin_bp.route('/users/<int:user_id>/deactivate', methods=['POST'])
@admin_only
def deactivate_user(user_id):
    user = User.query.get_or_404(user_id)
    user.is_active = False
    db.session.commit()
    flash('User deactivated successfully!', 'success')
    return redirect(url_for('admin.users'))

@admin_bp.route('/products')
@admin_only
def products():
    products = Product.query.all()
    return render_template('admin/products.html', products=products)

@admin_bp.route('/products/<int:product_id>/edit', methods=['GET', 'POST'])
@admin_only
def edit_product(product_id):
    product = Product.query.get_or_404(product_id)
    if request.method == 'POST':
        product.name = request.form.get('name')
        product.description = request.form.get('description')
        product.price = request.form.get('price')
        product.category = request.form.get('category')
        product.is_active = 'is_active' in request.form
        product.is_featured = 'is_featured' in request.form
        db.session.commit()
        flash('Product updated successfully!', 'success')
        return redirect(url_for('admin.products'))
    return render_template('admin/edit_product.html', product=product)

@admin_bp.route('/products/<int:product_id>/delete', methods=['POST'])
@admin_only
def delete_product(product_id):
    product = Product.query.get_or_404(product_id)
    db.session.delete(product)
    db.session.commit()
    flash('Product deleted successfully!', 'success')
    return redirect(url_for('admin.products'))

@admin_bp.route('/orders')
@admin_only
def orders():
    orders = Order.query.all()
    return render_template('admin/orders.html', orders=orders)

@admin_bp.route('/orders/<int:order_id>/view')
@admin_only
def view_order(order_id):
    order = Order.query.get_or_404(order_id)
    return render_template('admin/view_order.html', order=order)

@admin_bp.route('/orders/<int:order_id>/update_status', methods=['POST'])
@admin_only
def update_order_status(order_id):
    order = Order.query.get_or_404(order_id)
    new_status = request.form.get('status')
    order.status = new_status
    db.session.commit()
    flash('Order status updated successfully!', 'success')
    return redirect(url_for('admin.view_order', order_id=order_id))

@admin_bp.route('/consultants')
@admin_only
def consultants():
    consultants = User.query.filter_by(role='consultant').all()
    return render_template('admin/consultants.html', consultants=consultants)

@admin_bp.route('/consultants/<int:consultant_id>/approve', methods=['POST'])
@admin_only
def approve_consultant(consultant_id):
    consultant = User.query.get_or_404(consultant_id)
    consultant.is_approved = True
    db.session.commit()
    flash('Consultant approved successfully!', 'success')
    return redirect(url_for('admin.consultants'))

@admin_bp.route('/consultants/<int:consultant_id>/reject', methods=['POST'])
@admin_only
def reject_consultant(consultant_id):
    consultant = User.query.get_or_404(consultant_id)
    consultant.is_approved = False
    db.session.commit()
    flash('Consultant rejected!', 'warning')
    return redirect(url_for('admin.consultants'))

@admin_bp.route('/create_admin', methods=['GET', 'POST'])
@admin_only
def create_admin():
    if request.method == 'POST':
        username = request.form.get('username')
        email = request.form.get('email')
        password = request.form.get('password')

        if not username or not email or not password:
            flash('All fields are required.', 'danger')
            return render_template('admin/create_admin.html')

        if User.query.filter_by(username=username).first():
            flash('Username already exists.', 'danger')
            return render_template('admin/create_admin.html')

        if User.query.filter_by(email=email).first():
            flash('Email is already registered.', 'danger')
            return render_template('admin/create_admin.html')

        user = User(username=username, email=email, role='admin', is_approved=True)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
        flash('Admin user created successfully!', 'success')
        return redirect(url_for('admin.dashboard'))

    return render_template('admin/create_admin.html')
