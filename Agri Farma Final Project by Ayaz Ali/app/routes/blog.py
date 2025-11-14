"""
app/routes/blog.py
Blog/Knowledge Base: All blog post and article endpoints
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user
from app.models import BlogPost, User
from app import db

blog_bp = Blueprint('blog', __name__)

@blog_bp.route('/')
def blog_index():
    """Show all blog posts, newest first."""
    posts = BlogPost.query.order_by(BlogPost.created_at.desc()).all()
    return render_template('blog/index.html', posts=posts)

@blog_bp.route('/post/<int:post_id>')
def post_detail(post_id):
    """Show a single blog post."""
    post = BlogPost.query.get_or_404(post_id)
    author = User.query.get(post.user_id)
    return render_template('blog/post.html', post=post, author=author)

@blog_bp.route('/create', methods=['GET', 'POST'])
@login_required
def create_post():
    """Create a new blog post (knowledge base entry)."""
    if request.method == 'POST':
        title = request.form['title']
        content = request.form['content']
        category = request.form.get('category', '')
        tags = request.form.get('tags', '')
        if not title or not content:
            flash('Title and content are required.', 'danger')
            return render_template('blog/create_post.html')
        post = BlogPost(
            title=title,  # type: ignore
            content=content,  # type: ignore
            category=category,  # type: ignore
            tags=tags,  # type: ignore
            user_id=current_user.id  # type: ignore
        )
        db.session.add(post)
        db.session.commit()
        flash('Blog post created successfully!', 'success')
        return redirect(url_for('blog.blog_index'))
    return render_template('blog/create_post.html')
