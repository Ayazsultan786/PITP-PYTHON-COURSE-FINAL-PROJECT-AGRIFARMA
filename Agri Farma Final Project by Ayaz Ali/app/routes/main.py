"""
app/routes/main.py
Main blueprint: home, about, contact, and search
"""

from flask import Blueprint, render_template, request
from app.models import User, ForumThread, BlogPost, Product

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
@main_bp.route('/index')
def index():
    """Home page with stats and latest content."""
    total_users = User.query.count()
    total_threads = ForumThread.query.count()
    total_posts = BlogPost.query.count()
    total_products = Product.query.count()

    latest_posts = BlogPost.query.order_by(BlogPost.created_at.desc()).limit(3).all()
    featured_products = Product.query.filter_by(is_active=True).order_by(Product.created_at.desc()).limit(4).all()

    return render_template(
        'index.html',
        total_users=total_users,
        total_threads=total_threads,
        total_posts=total_posts,
        total_products=total_products,
        latest_posts=latest_posts,
        featured_products=featured_products
    )

@main_bp.route('/about')
def about():
    """About page."""
    return render_template('about.html')

@main_bp.route('/contact')
def contact():
    """Contact page."""
    return render_template('contact.html')

@main_bp.route('/search')
def search():
    """Global search for threads, blogs and products."""
    query = request.args.get('q', '').strip()
    threads, posts, products = [], [], []
    if query:
        threads = ForumThread.query.filter(
            ForumThread.title.contains(query) | ForumThread.content.contains(query)
        ).limit(10).all()
        posts = BlogPost.query.filter(
            BlogPost.title.contains(query) | BlogPost.content.contains(query)
        ).limit(10).all()
        products = Product.query.filter(
            Product.name.contains(query) | Product.description.contains(query)
        ).limit(10).all()
    return render_template(
        'search.html',
        query=query,
        threads=threads,
        posts=posts,
        products=products
    )
