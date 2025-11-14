"""
app/routes/consultancy.py
Consultancy: Register as consultant, list/approve consultants, profile view
"""

from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user
from app.models import Consultant, User
from app.forms import ConsultantRegistrationForm
from app import db

consultancy_bp = Blueprint('consultancy', __name__)

@consultancy_bp.route('/')
def consultant_directory():
    """Show all approved consultants in the directory."""
    consultants = Consultant.query.filter_by(approved=True).all()
    return render_template('consultancy/index.html', consultants=consultants)

@consultancy_bp.route('/consultant/<int:consultant_id>')
def consultant_profile(consultant_id):
    """Show detailed profile for a consultant."""
    consultant = Consultant.query.get_or_404(consultant_id)
    user = User.query.get(consultant.user_id)
    return render_template('consultancy/profile.html', consultant=consultant, user=user)

@consultancy_bp.route('/register', methods=['GET', 'POST'])
@login_required
def register_consultant():
    """Allow logged-in users to register as consultants"""
    if current_user.consultant_profile:
        flash('You have already registered as a consultant.', 'info')
        return redirect(url_for('consultancy.consultant_profile', consultant_id=current_user.consultant_profile.id))
    form = ConsultantRegistrationForm()
    if form.validate_on_submit():
        consultant = Consultant(
            user_id=current_user.id, # type: ignore
            expertise_area=form.expertise_area.data,
            experience_years=form.experience_years.data,
            bio=form.bio.data,
            approved=False
        )
        db.session.add(consultant)
        db.session.commit()
        flash('Consultant registration submitted! Await admin approval.', 'success')
        return redirect(url_for('consultancy.consultant_directory'))
    return render_template('consultancy/register.html', form=form)
