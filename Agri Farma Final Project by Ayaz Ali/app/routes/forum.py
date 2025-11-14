"""
app/routes/forum.py
Discussion forum (categories, threads, replies)
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user
from app.models import ForumCategory, ForumThread, ForumReply
from app.forms import ForumThreadForm
from app import db
from datetime import datetime

forum_bp = Blueprint('forum', __name__)

@forum_bp.route('/')
def forum_index():
    """Show all forum categories and recent threads."""
    categories = ForumCategory.query.order_by(ForumCategory.name.asc()).all()
    threads = ForumThread.query.order_by(ForumThread.created_at.desc()).limit(10).all()
    return render_template('forum/index.html', categories=categories, threads=threads)

@forum_bp.route('/category/<int:category_id>')
def category(category_id):
    """Display all threads in a category."""
    category = ForumCategory.query.get_or_404(category_id)
    threads = ForumThread.query.filter_by(category_id=category.id).order_by(ForumThread.created_at.desc()).all()
    return render_template('forum/category.html', category=category, threads=threads)

@forum_bp.route('/thread/<int:thread_id>')
def thread(thread_id):
    """Display single thread and all replies."""
    thread = ForumThread.query.get_or_404(thread_id)
    replies = ForumReply.query.filter_by(thread_id=thread.id).order_by(ForumReply.created_at.asc()).all()
    return render_template('forum/thread.html', thread=thread, replies=replies)

@forum_bp.route('/create', methods=['GET', 'POST'])
@login_required
def create_thread():
    """Create a new forum thread."""
    form = ForumThreadForm()
    form.category.choices = [(c.id, c.name) for c in ForumCategory.query.order_by(ForumCategory.name.asc()).all()]
    if form.validate_on_submit():
        thread = ForumThread(
            title=form.title.data,
            content=form.content.data,
            category_id=form.category.data,
            user_id=current_user.id # type: ignore
        )
        db.session.add(thread)
        db.session.commit()
        flash('Thread created!', 'success')
        return redirect(url_for('forum.thread', thread_id=thread.id))
    return render_template('forum/create_thread.html', form=form)

@forum_bp.route('/thread/<int:thread_id>/reply', methods=['POST'])
@login_required
def reply(thread_id):
    """Post a reply to a thread."""
    thread = ForumThread.query.get_or_404(thread_id)
    content = request.form['content']
    if not content:
        flash('Reply content required.', 'danger')
        return redirect(url_for('forum.thread', thread_id=thread.id))
    # pyright: ignore
    reply = ForumReply(content=content, thread_id=thread.id, user_id=current_user.id, created_at=datetime.utcnow())  # type: ignore
    db.session.add(reply)
    db.session.commit()
    flash('Reply posted.', 'success')
    return redirect(url_for('forum.thread', thread_id=thread.id))
