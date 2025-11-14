"""
app/routes/marketplace.py
Marketplace: product list, product detail, cart, checkout, and orders.
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash, session, current_app
from flask_login import login_required, current_user
from app.models import Product, Order, OrderItem, User
from app.forms import ProductForm
from app import db
import os
from werkzeug.utils import secure_filename

marketplace_bp = Blueprint('marketplace', __name__)

@marketplace_bp.route('/')
def shop():
    """Show all active products."""
    products = Product.query.filter_by(is_active=True).order_by(Product.created_at.desc()).all()
    return render_template('marketplace/shop.html', products=products)

@marketplace_bp.route('/product/<int:product_id>')
def product_detail(product_id):
    """Show details for a single product."""
    product = Product.query.get_or_404(product_id)
    return render_template('marketplace/product.html', product=product)

@marketplace_bp.route('/cart')
@login_required
def cart():
    """Show the user's (session-based) cart."""
    cart_items = session.get('cart', {})
    product_ids = [int(pid) for pid in cart_items.keys()]
    products = {p.id: p for p in Product.query.filter(Product.id.in_(product_ids)).all()}
    cart_products = []
    total = 0
    for pid, qty in cart_items.items():
        product = products.get(int(pid))
        if product:
            subtotal = int(qty) * float(product.price)
            cart_products.append({
                'product': product,
                'quantity': qty,
                'subtotal': subtotal
            })
            total += subtotal
    return render_template('marketplace/cart.html', cart_products=cart_products, total=total)

@marketplace_bp.route('/add_product', methods=['GET', 'POST'])
@login_required
def add_product():
    if not current_user.is_admin and not current_user.role == 'farmer':  # type: ignore
        flash('You do not have permission to add products.', 'danger')
        return redirect(url_for('main.index'))

    form = ProductForm()
    if form.validate_on_submit():
        image_filename = None
        if form.image.data:
            filename = secure_filename(form.image.data.filename)
            upload_folder = current_app.config['UPLOAD_FOLDER']
            image_filename = os.path.join('uploads', filename)
            form.image.data.save(os.path.join(upload_folder, filename))

        product = Product(
            name=form.name.data,
            description=form.description.data,
            price=form.price.data,
            category=form.category.data,
            seller_id=current_user.id, # type: ignore
            image_filename=image_filename,
            in_stock=form.in_stock.data,
            is_active=form.is_active.data,
            is_featured=form.is_featured.data
        )
        db.session.add(product)
        db.session.commit()
        flash('Product added successfully!', 'success')
        return redirect(url_for('marketplace.shop'))
    return render_template('marketplace/add_product.html', form=form)

@marketplace_bp.route('/add_to_cart/<int:product_id>', methods=['POST'])
@login_required
def add_to_cart(product_id):
    """Add a product to cart (session-based)."""
    cart = session.get('cart', {})
    qty = int(request.form.get('quantity', 1))
    cart[str(product_id)] = cart.get(str(product_id), 0) + qty
    session['cart'] = cart
    flash('Added to cart!', 'success')
    return redirect(url_for('marketplace.cart'))

@marketplace_bp.route('/checkout', methods=['GET', 'POST'])
@login_required
def checkout():
    """Place an order for all items in cart."""
    cart = session.get('cart', {})
    if not cart:
        flash('Cart is empty.', 'danger')
        return redirect(url_for('marketplace.cart'))
    if request.method == 'POST':
        # pyright: ignore
        order = Order(user_id=current_user.id, total_amount=0)  # type: ignore
        db.session.add(order)
        db.session.flush()
        total = 0
        for pid, qty in cart.items():
            product = Product.query.get(int(pid))
            if product:
                subtotal = int(qty) * float(product.price)
                # pyright: ignore
                item = OrderItem(
                    order_id=order.id,  # type: ignore
                    product_id=product.id,  # type: ignore
                    quantity=qty,  # type: ignore
                    price_at_purchase=product.price  # type: ignore
                )
                db.session.add(item)
                total += subtotal
        order.total_amount = total
        db.session.commit()
        session['cart'] = {}
        flash('Order placed successfully!', 'success')
        return redirect(url_for('marketplace.orders'))
    return render_template('marketplace/checkout.html')

@marketplace_bp.route('/orders')
@login_required
def orders():
    """Show all orders for logged-in user."""
    orders = Order.query.filter_by(user_id=current_user.id).order_by(Order.created_at.desc()).all()
    return render_template('marketplace/orders.html', orders=orders)
